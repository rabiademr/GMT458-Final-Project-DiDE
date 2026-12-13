/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 182.0, "minX": 0.0, "maxY": 3815.0, "series": [{"data": [[0.0, 182.0], [0.1, 182.0], [0.2, 182.0], [0.3, 182.0], [0.4, 182.0], [0.5, 182.0], [0.6, 182.0], [0.7, 182.0], [0.8, 182.0], [0.9, 182.0], [1.0, 182.0], [1.1, 182.0], [1.2, 182.0], [1.3, 182.0], [1.4, 182.0], [1.5, 182.0], [1.6, 182.0], [1.7, 182.0], [1.8, 182.0], [1.9, 182.0], [2.0, 185.0], [2.1, 185.0], [2.2, 185.0], [2.3, 185.0], [2.4, 185.0], [2.5, 185.0], [2.6, 185.0], [2.7, 185.0], [2.8, 185.0], [2.9, 185.0], [3.0, 185.0], [3.1, 185.0], [3.2, 185.0], [3.3, 185.0], [3.4, 185.0], [3.5, 185.0], [3.6, 185.0], [3.7, 185.0], [3.8, 185.0], [3.9, 185.0], [4.0, 261.0], [4.1, 261.0], [4.2, 261.0], [4.3, 261.0], [4.4, 261.0], [4.5, 261.0], [4.6, 261.0], [4.7, 261.0], [4.8, 261.0], [4.9, 261.0], [5.0, 261.0], [5.1, 261.0], [5.2, 261.0], [5.3, 261.0], [5.4, 261.0], [5.5, 261.0], [5.6, 261.0], [5.7, 261.0], [5.8, 261.0], [5.9, 261.0], [6.0, 279.0], [6.1, 279.0], [6.2, 279.0], [6.3, 279.0], [6.4, 279.0], [6.5, 279.0], [6.6, 279.0], [6.7, 279.0], [6.8, 279.0], [6.9, 279.0], [7.0, 279.0], [7.1, 279.0], [7.2, 279.0], [7.3, 279.0], [7.4, 279.0], [7.5, 279.0], [7.6, 279.0], [7.7, 279.0], [7.8, 279.0], [7.9, 279.0], [8.0, 293.0], [8.1, 293.0], [8.2, 293.0], [8.3, 293.0], [8.4, 293.0], [8.5, 293.0], [8.6, 293.0], [8.7, 293.0], [8.8, 293.0], [8.9, 293.0], [9.0, 293.0], [9.1, 293.0], [9.2, 293.0], [9.3, 293.0], [9.4, 293.0], [9.5, 293.0], [9.6, 293.0], [9.7, 293.0], [9.8, 293.0], [9.9, 293.0], [10.0, 294.0], [10.1, 294.0], [10.2, 294.0], [10.3, 294.0], [10.4, 294.0], [10.5, 294.0], [10.6, 294.0], [10.7, 294.0], [10.8, 294.0], [10.9, 294.0], [11.0, 294.0], [11.1, 294.0], [11.2, 294.0], [11.3, 294.0], [11.4, 294.0], [11.5, 294.0], [11.6, 294.0], [11.7, 294.0], [11.8, 294.0], [11.9, 294.0], [12.0, 299.0], [12.1, 299.0], [12.2, 299.0], [12.3, 299.0], [12.4, 299.0], [12.5, 299.0], [12.6, 299.0], [12.7, 299.0], [12.8, 299.0], [12.9, 299.0], [13.0, 299.0], [13.1, 299.0], [13.2, 299.0], [13.3, 299.0], [13.4, 299.0], [13.5, 299.0], [13.6, 299.0], [13.7, 299.0], [13.8, 299.0], [13.9, 299.0], [14.0, 300.0], [14.1, 300.0], [14.2, 300.0], [14.3, 300.0], [14.4, 300.0], [14.5, 300.0], [14.6, 300.0], [14.7, 300.0], [14.8, 300.0], [14.9, 300.0], [15.0, 300.0], [15.1, 300.0], [15.2, 300.0], [15.3, 300.0], [15.4, 300.0], [15.5, 300.0], [15.6, 300.0], [15.7, 300.0], [15.8, 300.0], [15.9, 300.0], [16.0, 304.0], [16.1, 304.0], [16.2, 304.0], [16.3, 304.0], [16.4, 304.0], [16.5, 304.0], [16.6, 304.0], [16.7, 304.0], [16.8, 304.0], [16.9, 304.0], [17.0, 304.0], [17.1, 304.0], [17.2, 304.0], [17.3, 304.0], [17.4, 304.0], [17.5, 304.0], [17.6, 304.0], [17.7, 304.0], [17.8, 304.0], [17.9, 304.0], [18.0, 307.0], [18.1, 307.0], [18.2, 307.0], [18.3, 307.0], [18.4, 307.0], [18.5, 307.0], [18.6, 307.0], [18.7, 307.0], [18.8, 307.0], [18.9, 307.0], [19.0, 307.0], [19.1, 307.0], [19.2, 307.0], [19.3, 307.0], [19.4, 307.0], [19.5, 307.0], [19.6, 307.0], [19.7, 307.0], [19.8, 307.0], [19.9, 307.0], [20.0, 316.0], [20.1, 316.0], [20.2, 316.0], [20.3, 316.0], [20.4, 316.0], [20.5, 316.0], [20.6, 316.0], [20.7, 316.0], [20.8, 316.0], [20.9, 316.0], [21.0, 316.0], [21.1, 316.0], [21.2, 316.0], [21.3, 316.0], [21.4, 316.0], [21.5, 316.0], [21.6, 316.0], [21.7, 316.0], [21.8, 316.0], [21.9, 316.0], [22.0, 324.0], [22.1, 324.0], [22.2, 324.0], [22.3, 324.0], [22.4, 324.0], [22.5, 324.0], [22.6, 324.0], [22.7, 324.0], [22.8, 324.0], [22.9, 324.0], [23.0, 324.0], [23.1, 324.0], [23.2, 324.0], [23.3, 324.0], [23.4, 324.0], [23.5, 324.0], [23.6, 324.0], [23.7, 324.0], [23.8, 324.0], [23.9, 324.0], [24.0, 346.0], [24.1, 346.0], [24.2, 346.0], [24.3, 346.0], [24.4, 346.0], [24.5, 346.0], [24.6, 346.0], [24.7, 346.0], [24.8, 346.0], [24.9, 346.0], [25.0, 346.0], [25.1, 346.0], [25.2, 346.0], [25.3, 346.0], [25.4, 346.0], [25.5, 346.0], [25.6, 346.0], [25.7, 346.0], [25.8, 346.0], [25.9, 346.0], [26.0, 361.0], [26.1, 361.0], [26.2, 361.0], [26.3, 361.0], [26.4, 361.0], [26.5, 361.0], [26.6, 361.0], [26.7, 361.0], [26.8, 361.0], [26.9, 361.0], [27.0, 361.0], [27.1, 361.0], [27.2, 361.0], [27.3, 361.0], [27.4, 361.0], [27.5, 361.0], [27.6, 361.0], [27.7, 361.0], [27.8, 361.0], [27.9, 361.0], [28.0, 371.0], [28.1, 371.0], [28.2, 371.0], [28.3, 371.0], [28.4, 371.0], [28.5, 371.0], [28.6, 371.0], [28.7, 371.0], [28.8, 371.0], [28.9, 371.0], [29.0, 371.0], [29.1, 371.0], [29.2, 371.0], [29.3, 371.0], [29.4, 371.0], [29.5, 371.0], [29.6, 371.0], [29.7, 371.0], [29.8, 371.0], [29.9, 371.0], [30.0, 402.0], [30.1, 402.0], [30.2, 402.0], [30.3, 402.0], [30.4, 402.0], [30.5, 402.0], [30.6, 402.0], [30.7, 402.0], [30.8, 402.0], [30.9, 402.0], [31.0, 402.0], [31.1, 402.0], [31.2, 402.0], [31.3, 402.0], [31.4, 402.0], [31.5, 402.0], [31.6, 402.0], [31.7, 402.0], [31.8, 402.0], [31.9, 402.0], [32.0, 459.0], [32.1, 459.0], [32.2, 459.0], [32.3, 459.0], [32.4, 459.0], [32.5, 459.0], [32.6, 459.0], [32.7, 459.0], [32.8, 459.0], [32.9, 459.0], [33.0, 459.0], [33.1, 459.0], [33.2, 459.0], [33.3, 459.0], [33.4, 459.0], [33.5, 459.0], [33.6, 459.0], [33.7, 459.0], [33.8, 459.0], [33.9, 459.0], [34.0, 474.0], [34.1, 474.0], [34.2, 474.0], [34.3, 474.0], [34.4, 474.0], [34.5, 474.0], [34.6, 474.0], [34.7, 474.0], [34.8, 474.0], [34.9, 474.0], [35.0, 474.0], [35.1, 474.0], [35.2, 474.0], [35.3, 474.0], [35.4, 474.0], [35.5, 474.0], [35.6, 474.0], [35.7, 474.0], [35.8, 474.0], [35.9, 474.0], [36.0, 490.0], [36.1, 490.0], [36.2, 490.0], [36.3, 490.0], [36.4, 490.0], [36.5, 490.0], [36.6, 490.0], [36.7, 490.0], [36.8, 490.0], [36.9, 490.0], [37.0, 490.0], [37.1, 490.0], [37.2, 490.0], [37.3, 490.0], [37.4, 490.0], [37.5, 490.0], [37.6, 490.0], [37.7, 490.0], [37.8, 490.0], [37.9, 490.0], [38.0, 494.0], [38.1, 494.0], [38.2, 494.0], [38.3, 494.0], [38.4, 494.0], [38.5, 494.0], [38.6, 494.0], [38.7, 494.0], [38.8, 494.0], [38.9, 494.0], [39.0, 494.0], [39.1, 494.0], [39.2, 494.0], [39.3, 494.0], [39.4, 494.0], [39.5, 494.0], [39.6, 494.0], [39.7, 494.0], [39.8, 494.0], [39.9, 494.0], [40.0, 512.0], [40.1, 512.0], [40.2, 512.0], [40.3, 512.0], [40.4, 512.0], [40.5, 512.0], [40.6, 512.0], [40.7, 512.0], [40.8, 512.0], [40.9, 512.0], [41.0, 512.0], [41.1, 512.0], [41.2, 512.0], [41.3, 512.0], [41.4, 512.0], [41.5, 512.0], [41.6, 512.0], [41.7, 512.0], [41.8, 512.0], [41.9, 512.0], [42.0, 518.0], [42.1, 518.0], [42.2, 518.0], [42.3, 518.0], [42.4, 518.0], [42.5, 518.0], [42.6, 518.0], [42.7, 518.0], [42.8, 518.0], [42.9, 518.0], [43.0, 518.0], [43.1, 518.0], [43.2, 518.0], [43.3, 518.0], [43.4, 518.0], [43.5, 518.0], [43.6, 518.0], [43.7, 518.0], [43.8, 518.0], [43.9, 518.0], [44.0, 520.0], [44.1, 520.0], [44.2, 520.0], [44.3, 520.0], [44.4, 520.0], [44.5, 520.0], [44.6, 520.0], [44.7, 520.0], [44.8, 520.0], [44.9, 520.0], [45.0, 520.0], [45.1, 520.0], [45.2, 520.0], [45.3, 520.0], [45.4, 520.0], [45.5, 520.0], [45.6, 520.0], [45.7, 520.0], [45.8, 520.0], [45.9, 520.0], [46.0, 561.0], [46.1, 561.0], [46.2, 561.0], [46.3, 561.0], [46.4, 561.0], [46.5, 561.0], [46.6, 561.0], [46.7, 561.0], [46.8, 561.0], [46.9, 561.0], [47.0, 561.0], [47.1, 561.0], [47.2, 561.0], [47.3, 561.0], [47.4, 561.0], [47.5, 561.0], [47.6, 561.0], [47.7, 561.0], [47.8, 561.0], [47.9, 561.0], [48.0, 600.0], [48.1, 600.0], [48.2, 600.0], [48.3, 600.0], [48.4, 600.0], [48.5, 600.0], [48.6, 600.0], [48.7, 600.0], [48.8, 600.0], [48.9, 600.0], [49.0, 600.0], [49.1, 600.0], [49.2, 600.0], [49.3, 600.0], [49.4, 600.0], [49.5, 600.0], [49.6, 600.0], [49.7, 600.0], [49.8, 600.0], [49.9, 600.0], [50.0, 615.0], [50.1, 615.0], [50.2, 615.0], [50.3, 615.0], [50.4, 615.0], [50.5, 615.0], [50.6, 615.0], [50.7, 615.0], [50.8, 615.0], [50.9, 615.0], [51.0, 615.0], [51.1, 615.0], [51.2, 615.0], [51.3, 615.0], [51.4, 615.0], [51.5, 615.0], [51.6, 615.0], [51.7, 615.0], [51.8, 615.0], [51.9, 615.0], [52.0, 615.0], [52.1, 615.0], [52.2, 615.0], [52.3, 615.0], [52.4, 615.0], [52.5, 615.0], [52.6, 615.0], [52.7, 615.0], [52.8, 615.0], [52.9, 615.0], [53.0, 615.0], [53.1, 615.0], [53.2, 615.0], [53.3, 615.0], [53.4, 615.0], [53.5, 615.0], [53.6, 615.0], [53.7, 615.0], [53.8, 615.0], [53.9, 615.0], [54.0, 640.0], [54.1, 640.0], [54.2, 640.0], [54.3, 640.0], [54.4, 640.0], [54.5, 640.0], [54.6, 640.0], [54.7, 640.0], [54.8, 640.0], [54.9, 640.0], [55.0, 640.0], [55.1, 640.0], [55.2, 640.0], [55.3, 640.0], [55.4, 640.0], [55.5, 640.0], [55.6, 640.0], [55.7, 640.0], [55.8, 640.0], [55.9, 640.0], [56.0, 641.0], [56.1, 641.0], [56.2, 641.0], [56.3, 641.0], [56.4, 641.0], [56.5, 641.0], [56.6, 641.0], [56.7, 641.0], [56.8, 641.0], [56.9, 641.0], [57.0, 641.0], [57.1, 641.0], [57.2, 641.0], [57.3, 641.0], [57.4, 641.0], [57.5, 641.0], [57.6, 641.0], [57.7, 641.0], [57.8, 641.0], [57.9, 641.0], [58.0, 695.0], [58.1, 695.0], [58.2, 695.0], [58.3, 695.0], [58.4, 695.0], [58.5, 695.0], [58.6, 695.0], [58.7, 695.0], [58.8, 695.0], [58.9, 695.0], [59.0, 695.0], [59.1, 695.0], [59.2, 695.0], [59.3, 695.0], [59.4, 695.0], [59.5, 695.0], [59.6, 695.0], [59.7, 695.0], [59.8, 695.0], [59.9, 695.0], [60.0, 704.0], [60.1, 704.0], [60.2, 704.0], [60.3, 704.0], [60.4, 704.0], [60.5, 704.0], [60.6, 704.0], [60.7, 704.0], [60.8, 704.0], [60.9, 704.0], [61.0, 704.0], [61.1, 704.0], [61.2, 704.0], [61.3, 704.0], [61.4, 704.0], [61.5, 704.0], [61.6, 704.0], [61.7, 704.0], [61.8, 704.0], [61.9, 704.0], [62.0, 721.0], [62.1, 721.0], [62.2, 721.0], [62.3, 721.0], [62.4, 721.0], [62.5, 721.0], [62.6, 721.0], [62.7, 721.0], [62.8, 721.0], [62.9, 721.0], [63.0, 721.0], [63.1, 721.0], [63.2, 721.0], [63.3, 721.0], [63.4, 721.0], [63.5, 721.0], [63.6, 721.0], [63.7, 721.0], [63.8, 721.0], [63.9, 721.0], [64.0, 786.0], [64.1, 786.0], [64.2, 786.0], [64.3, 786.0], [64.4, 786.0], [64.5, 786.0], [64.6, 786.0], [64.7, 786.0], [64.8, 786.0], [64.9, 786.0], [65.0, 786.0], [65.1, 786.0], [65.2, 786.0], [65.3, 786.0], [65.4, 786.0], [65.5, 786.0], [65.6, 786.0], [65.7, 786.0], [65.8, 786.0], [65.9, 786.0], [66.0, 805.0], [66.1, 805.0], [66.2, 805.0], [66.3, 805.0], [66.4, 805.0], [66.5, 805.0], [66.6, 805.0], [66.7, 805.0], [66.8, 805.0], [66.9, 805.0], [67.0, 805.0], [67.1, 805.0], [67.2, 805.0], [67.3, 805.0], [67.4, 805.0], [67.5, 805.0], [67.6, 805.0], [67.7, 805.0], [67.8, 805.0], [67.9, 805.0], [68.0, 807.0], [68.1, 807.0], [68.2, 807.0], [68.3, 807.0], [68.4, 807.0], [68.5, 807.0], [68.6, 807.0], [68.7, 807.0], [68.8, 807.0], [68.9, 807.0], [69.0, 807.0], [69.1, 807.0], [69.2, 807.0], [69.3, 807.0], [69.4, 807.0], [69.5, 807.0], [69.6, 807.0], [69.7, 807.0], [69.8, 807.0], [69.9, 807.0], [70.0, 892.0], [70.1, 892.0], [70.2, 892.0], [70.3, 892.0], [70.4, 892.0], [70.5, 892.0], [70.6, 892.0], [70.7, 892.0], [70.8, 892.0], [70.9, 892.0], [71.0, 892.0], [71.1, 892.0], [71.2, 892.0], [71.3, 892.0], [71.4, 892.0], [71.5, 892.0], [71.6, 892.0], [71.7, 892.0], [71.8, 892.0], [71.9, 892.0], [72.0, 892.0], [72.1, 892.0], [72.2, 892.0], [72.3, 892.0], [72.4, 892.0], [72.5, 892.0], [72.6, 892.0], [72.7, 892.0], [72.8, 892.0], [72.9, 892.0], [73.0, 892.0], [73.1, 892.0], [73.2, 892.0], [73.3, 892.0], [73.4, 892.0], [73.5, 892.0], [73.6, 892.0], [73.7, 892.0], [73.8, 892.0], [73.9, 892.0], [74.0, 949.0], [74.1, 949.0], [74.2, 949.0], [74.3, 949.0], [74.4, 949.0], [74.5, 949.0], [74.6, 949.0], [74.7, 949.0], [74.8, 949.0], [74.9, 949.0], [75.0, 949.0], [75.1, 949.0], [75.2, 949.0], [75.3, 949.0], [75.4, 949.0], [75.5, 949.0], [75.6, 949.0], [75.7, 949.0], [75.8, 949.0], [75.9, 949.0], [76.0, 978.0], [76.1, 978.0], [76.2, 978.0], [76.3, 978.0], [76.4, 978.0], [76.5, 978.0], [76.6, 978.0], [76.7, 978.0], [76.8, 978.0], [76.9, 978.0], [77.0, 978.0], [77.1, 978.0], [77.2, 978.0], [77.3, 978.0], [77.4, 978.0], [77.5, 978.0], [77.6, 978.0], [77.7, 978.0], [77.8, 978.0], [77.9, 978.0], [78.0, 1377.0], [78.1, 1377.0], [78.2, 1377.0], [78.3, 1377.0], [78.4, 1377.0], [78.5, 1377.0], [78.6, 1377.0], [78.7, 1377.0], [78.8, 1377.0], [78.9, 1377.0], [79.0, 1377.0], [79.1, 1377.0], [79.2, 1377.0], [79.3, 1377.0], [79.4, 1377.0], [79.5, 1377.0], [79.6, 1377.0], [79.7, 1377.0], [79.8, 1377.0], [79.9, 1377.0], [80.0, 1547.0], [80.1, 1547.0], [80.2, 1547.0], [80.3, 1547.0], [80.4, 1547.0], [80.5, 1547.0], [80.6, 1547.0], [80.7, 1547.0], [80.8, 1547.0], [80.9, 1547.0], [81.0, 1547.0], [81.1, 1547.0], [81.2, 1547.0], [81.3, 1547.0], [81.4, 1547.0], [81.5, 1547.0], [81.6, 1547.0], [81.7, 1547.0], [81.8, 1547.0], [81.9, 1547.0], [82.0, 1555.0], [82.1, 1555.0], [82.2, 1555.0], [82.3, 1555.0], [82.4, 1555.0], [82.5, 1555.0], [82.6, 1555.0], [82.7, 1555.0], [82.8, 1555.0], [82.9, 1555.0], [83.0, 1555.0], [83.1, 1555.0], [83.2, 1555.0], [83.3, 1555.0], [83.4, 1555.0], [83.5, 1555.0], [83.6, 1555.0], [83.7, 1555.0], [83.8, 1555.0], [83.9, 1555.0], [84.0, 1596.0], [84.1, 1596.0], [84.2, 1596.0], [84.3, 1596.0], [84.4, 1596.0], [84.5, 1596.0], [84.6, 1596.0], [84.7, 1596.0], [84.8, 1596.0], [84.9, 1596.0], [85.0, 1596.0], [85.1, 1596.0], [85.2, 1596.0], [85.3, 1596.0], [85.4, 1596.0], [85.5, 1596.0], [85.6, 1596.0], [85.7, 1596.0], [85.8, 1596.0], [85.9, 1596.0], [86.0, 1818.0], [86.1, 1818.0], [86.2, 1818.0], [86.3, 1818.0], [86.4, 1818.0], [86.5, 1818.0], [86.6, 1818.0], [86.7, 1818.0], [86.8, 1818.0], [86.9, 1818.0], [87.0, 1818.0], [87.1, 1818.0], [87.2, 1818.0], [87.3, 1818.0], [87.4, 1818.0], [87.5, 1818.0], [87.6, 1818.0], [87.7, 1818.0], [87.8, 1818.0], [87.9, 1818.0], [88.0, 2417.0], [88.1, 2417.0], [88.2, 2417.0], [88.3, 2417.0], [88.4, 2417.0], [88.5, 2417.0], [88.6, 2417.0], [88.7, 2417.0], [88.8, 2417.0], [88.9, 2417.0], [89.0, 2417.0], [89.1, 2417.0], [89.2, 2417.0], [89.3, 2417.0], [89.4, 2417.0], [89.5, 2417.0], [89.6, 2417.0], [89.7, 2417.0], [89.8, 2417.0], [89.9, 2417.0], [90.0, 2800.0], [90.1, 2800.0], [90.2, 2800.0], [90.3, 2800.0], [90.4, 2800.0], [90.5, 2800.0], [90.6, 2800.0], [90.7, 2800.0], [90.8, 2800.0], [90.9, 2800.0], [91.0, 2800.0], [91.1, 2800.0], [91.2, 2800.0], [91.3, 2800.0], [91.4, 2800.0], [91.5, 2800.0], [91.6, 2800.0], [91.7, 2800.0], [91.8, 2800.0], [91.9, 2800.0], [92.0, 2812.0], [92.1, 2812.0], [92.2, 2812.0], [92.3, 2812.0], [92.4, 2812.0], [92.5, 2812.0], [92.6, 2812.0], [92.7, 2812.0], [92.8, 2812.0], [92.9, 2812.0], [93.0, 2812.0], [93.1, 2812.0], [93.2, 2812.0], [93.3, 2812.0], [93.4, 2812.0], [93.5, 2812.0], [93.6, 2812.0], [93.7, 2812.0], [93.8, 2812.0], [93.9, 2812.0], [94.0, 2842.0], [94.1, 2842.0], [94.2, 2842.0], [94.3, 2842.0], [94.4, 2842.0], [94.5, 2842.0], [94.6, 2842.0], [94.7, 2842.0], [94.8, 2842.0], [94.9, 2842.0], [95.0, 2842.0], [95.1, 2842.0], [95.2, 2842.0], [95.3, 2842.0], [95.4, 2842.0], [95.5, 2842.0], [95.6, 2842.0], [95.7, 2842.0], [95.8, 2842.0], [95.9, 2842.0], [96.0, 2942.0], [96.1, 2942.0], [96.2, 2942.0], [96.3, 2942.0], [96.4, 2942.0], [96.5, 2942.0], [96.6, 2942.0], [96.7, 2942.0], [96.8, 2942.0], [96.9, 2942.0], [97.0, 2942.0], [97.1, 2942.0], [97.2, 2942.0], [97.3, 2942.0], [97.4, 2942.0], [97.5, 2942.0], [97.6, 2942.0], [97.7, 2942.0], [97.8, 2942.0], [97.9, 2942.0], [98.0, 3815.0], [98.1, 3815.0], [98.2, 3815.0], [98.3, 3815.0], [98.4, 3815.0], [98.5, 3815.0], [98.6, 3815.0], [98.7, 3815.0], [98.8, 3815.0], [98.9, 3815.0], [99.0, 3815.0], [99.1, 3815.0], [99.2, 3815.0], [99.3, 3815.0], [99.4, 3815.0], [99.5, 3815.0], [99.6, 3815.0], [99.7, 3815.0], [99.8, 3815.0], [99.9, 3815.0]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 100.0, "maxY": 8.0, "series": [{"data": [[600.0, 6.0], [2400.0, 1.0], [700.0, 3.0], [2800.0, 3.0], [2900.0, 1.0], [200.0, 5.0], [800.0, 4.0], [900.0, 2.0], [3800.0, 1.0], [300.0, 8.0], [1300.0, 1.0], [1500.0, 3.0], [400.0, 5.0], [100.0, 2.0], [1800.0, 1.0], [500.0, 4.0]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 10.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 20.0, "series": [{"data": [[0.0, 20.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 20.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 10.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 5.280000000000002, "minX": 1.7971839E12, "maxY": 5.280000000000002, "series": [{"data": [[1.7971839E12, 5.280000000000002]], "isOverall": false, "label": "Citizens viewing the map", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7971839E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 313.3333333333333, "minX": 1.0, "maxY": 1433.1818181818182, "series": [{"data": [[1.0, 313.3333333333333], [2.0, 711.75], [4.0, 460.0], [8.0, 1433.1818181818182], [5.0, 733.5454545454545], [3.0, 354.2], [6.0, 1262.5], [7.0, 1277.3333333333333]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}, {"data": [[5.280000000000002, 914.26]], "isOverall": false, "label": "2 - events_all (viewport bbox)-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 8.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 190.83333333333334, "minX": 1.7971839E12, "maxY": 30853.333333333332, "series": [{"data": [[1.7971839E12, 30853.333333333332]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7971839E12, 190.83333333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7971839E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 914.26, "minX": 1.7971839E12, "maxY": 914.26, "series": [{"data": [[1.7971839E12, 914.26]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7971839E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 800.0, "minX": 1.7971839E12, "maxY": 800.0, "series": [{"data": [[1.7971839E12, 800.0]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7971839E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 66.77999999999997, "minX": 1.7971839E12, "maxY": 66.77999999999997, "series": [{"data": [[1.7971839E12, 66.77999999999997]], "isOverall": false, "label": "2 - events_all (viewport bbox)", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7971839E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 182.0, "minX": 1.7971839E12, "maxY": 3815.0, "series": [{"data": [[1.7971839E12, 3815.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7971839E12, 182.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7971839E12, 2761.6999999999994]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7971839E12, 3815.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7971839E12, 607.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7971839E12, 2886.9999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7971839E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 371.0, "minX": 3.0, "maxY": 1094.0, "series": [{"data": [[4.0, 1094.0], [8.0, 849.5], [9.0, 518.0], [5.0, 512.0], [3.0, 371.0], [7.0, 520.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 9.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 333.0, "minX": 3.0, "maxY": 1039.0, "series": [{"data": [[4.0, 1039.0], [8.0, 815.0], [9.0, 470.0], [5.0, 434.0], [3.0, 333.0], [7.0, 518.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 9.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.8333333333333334, "minX": 1.7971839E12, "maxY": 0.8333333333333334, "series": [{"data": [[1.7971839E12, 0.8333333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7971839E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.8333333333333334, "minX": 1.7971839E12, "maxY": 0.8333333333333334, "series": [{"data": [[1.7971839E12, 0.8333333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7971839E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.8333333333333334, "minX": 1.7971839E12, "maxY": 0.8333333333333334, "series": [{"data": [[1.7971839E12, 0.8333333333333334]], "isOverall": false, "label": "2 - events_all (viewport bbox)-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7971839E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.8333333333333334, "minX": 1.7971839E12, "maxY": 0.8333333333333334, "series": [{"data": [[1.7971839E12, 0.8333333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7971839E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

