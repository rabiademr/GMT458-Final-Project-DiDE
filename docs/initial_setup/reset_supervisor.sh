#!/usr/bin/env bash
# Sets a new 2FA key (and, if you type one, a new password) for an existing supervisor.
#   bash docs/initial_setup/reset_supervisor.sh <username> [DATABASE_URL]
# Without DATABASE_URL: the local Docker database; with it (e.g. the Neon connection string): that database.
# The password is asked hidden; the 2FA key is shown only as a QR code and the screen is cleared afterwards.
set -euo pipefail
U="${1:?username}"; DBURL="${2:-}"
DBURL=$(printf '%s' "$DBURL" | sed -E "s/^[[:space:]]*(psql[[:space:]]+)?['\"]?//; s/['\"]?[[:space:]]*$//")
if [ -n "$DBURL" ]; then
  printf '%s' "$DBURL" | grep -Eq '^postgres(ql)?://' || { echo "The database address must start with postgresql://"; exit 1; }
  DBURL="${DBURL%%\?*}?sslmode=require"
fi
while :; do
  read -r -s -p "New password for ${U} (hidden; just press Enter to keep the current one): " PW; echo
  [ -z "$PW" ] && { echo "Password unchanged – only the 2FA key is renewed."; break; }
  read -r -s -p "Repeat the password: " PW2; echo
  if [ "$PW" != "$PW2" ]; then echo "Passwords do not match – try again."; continue; fi
  if [ ${#PW} -lt 8 ] || ! [[ $PW =~ [a-z] ]] || ! [[ $PW =~ [A-Z] ]] || ! [[ $PW =~ [^a-zA-Z0-9] ]]; then
    echo "Needs at least 8 characters, a lower-case and an upper-case letter and a symbol – try again."; continue
  fi
  break
done
if [ -n "$DBURL" ]; then PSQL=(docker exec -i dide-db psql "$DBURL"); else PSQL=(docker exec -i dide-db psql -U postgres -d dide_db); fi
N=$("${PSQL[@]}" -tAq -v u="$U" <<'SQL'
SELECT count(*) FROM public.users WHERE username = :'u';
SQL
)
[ "$N" = "1" ] || { echo "User '${U}' not found in this database."; exit 1; }
TAG=local; [ -n "$DBURL" ] && TAG=live
S=$(docker exec dide-app node -e "console.log(require('speakeasy').generateSecret({length: 20}).base32)")
echo "Scan this QR code with your authenticator app. Do not take a screenshot of it."
docker exec dide-app node -e "require('qrcode-terminal').generate(process.argv[1], {small: true})" \
  "otpauth://totp/DiDe%20${TAG}%20(${U})?secret=${S}&issuer=DiDe"
read -r -p "After scanning, press Enter – the screen is then cleared ... " _
printf '\033[2J\033[3J\033[H'
if [ -n "$PW" ]; then
"${PSQL[@]}" -v ON_ERROR_STOP=1 -q -v u="$U" -v pw="$PW" -v s="$S" <<'SQL'
BEGIN;
SELECT set_config('app.password_plain', :'pw', true) \g /dev/null
UPDATE public.users SET password_hash = crypt(:'pw', gen_salt('bf', 10)),
       two_factor_secret = :'s', two_factor_enabled = TRUE
WHERE username = :'u';
COMMIT;
SQL
else
"${PSQL[@]}" -v ON_ERROR_STOP=1 -q -v u="$U" -v s="$S" <<'SQL'
UPDATE public.users SET two_factor_secret = :'s', two_factor_enabled = TRUE WHERE username = :'u';
SQL
fi
echo "Password and 2FA key of '${U}' were reset. Log in with your password and the code of 'DiDe ${TAG}'."
