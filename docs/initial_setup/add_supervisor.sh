#!/usr/bin/env bash
# Creates a DiDE supervisor account with two-factor authentication (2FA)
# without writing the password or the 2FA key into a file.
#
#   bash docs/initial_setup/add_supervisor.sh <username> "<name>" <email> [DATABASE_URL]
#
# * Needs the Docker setup running (containers dide-app and dide-db).
# * The 2FA key comes from the TOTP_SECRET environment variable; if it is not set, a new
#   key is generated with the app's own library (speakeasy). A QR code is shown in the
#   terminal: scan it with Google Authenticator or a similar app. Do not share it.
#   Use the same TOTP_SECRET for the local and the live database to keep one phone entry.
# * The password is asked for and not shown. Policy: at least 8 characters, a lower-case
#   letter, an upper-case letter and a symbol.
# * Without DATABASE_URL the account is created in the local Docker database; with it
#   (for example the Neon connection string) in that database.
set -euo pipefail

U="${1:?username}"; NAME="${2:?name}"; EMAIL="${3:?email}"; DBURL="${4:-}"

if [ -z "${TOTP_SECRET:-}" ]; then
  TOTP_SECRET=$(docker exec dide-app node -e "console.log(require('speakeasy').generateSecret({length: 20}).base32)")
  echo "New 2FA key generated. To reuse it for another database run:  export TOTP_SECRET=$TOTP_SECRET"
fi

OTPAUTH="otpauth://totp/DiDe%20(${U})?secret=${TOTP_SECRET}&issuer=DiDe"
echo "Scan this QR code with your authenticator app (skip it if this key is already on your phone):"
docker exec dide-app node -e "require('qrcode-terminal').generate(process.argv[1], {small: true})" "$OTPAUTH"

read -r -s -p "Password for ${U}: " PW; echo
read -r -s -p "Repeat the password: " PW2; echo
[ "$PW" = "$PW2" ] || { echo "Passwords do not match."; exit 1; }

if [ -n "$DBURL" ]; then
  PSQL=(docker exec -i dide-db psql "$DBURL")
else
  PSQL=(docker exec -i dide-db psql -U postgres -d dide_db)
fi

"${PSQL[@]}" -v ON_ERROR_STOP=1 -q \
  -v u="$U" -v n="$NAME" -v e="$EMAIL" -v pw="$PW" -v s="$TOTP_SECRET" <<'SQL'
BEGIN;
-- the users trigger checks the password policy on the plain password
SELECT set_config('app.password_plain', :'pw', true) \g /dev/null
INSERT INTO public.users (username, password_hash, role, name, email,
                          email_verified, is_verified, is_active,
                          two_factor_secret, two_factor_enabled)
VALUES (:'u', crypt(:'pw', gen_salt('bf', 10)), 'supervisor', :'n', :'e',
        TRUE, TRUE, TRUE, :'s', TRUE);
COMMIT;
SQL

echo "Supervisor '${U}' created. Log in with the password and the 6-digit code from the app."
