document.addEventListener("DOMContentLoaded", function(){
    const info = [];
    document.querySelectorAll("#gallery img").forEach(function(img){
        info.push({
            element : img,
            text : img.alt.trim().toLowerCase()
        }); // [ { element: <img alt="Rabbit">, text: "rabbit" },  0번째 칸
            //   { element: <img alt="Sea">, text: "sea" }        // 1번째 칸
            // ]
    });
    function filter(){
        const query = this.value.trim().toLowerCase();
        info.forEach(function(img){ // img = { element: <img alt="Rabbit">, text: "rabbit" }
                                    // a.forEach(function(변수명)) => 이때의 변수값은 index가 아니라 리스트 a의 데이터가 
                                    // {}단위로 순서대로 들어온다.
                                    // img 자리에는 0이 들어오는 게 아니라, 0번째 칸에 있던 데이터 전체가 통째로
            let index = 0;
            if (query) { // "사용자가 검색창에 단 한 글자라도 입력을 했다면?" 이라는 뜻
                index = img.text.indexOf(query); // "지금 보고 있는 이미지 텍스트(img.text) 안에서,
                                                // 사용자가 친 검색어(query)가 몇 번째 칸에서 시작해?"
                                                // 찾는 문자열이 없으면 -1 반환
            }
            img.element.style.display = (index === -1) ? "none" : "";
            // 만약 검색어가 없어서 index가 -1이라면, 그 이미지의 스타일을 display: none으로 바꿔서 화면에서 숨깁니다. 
            // 반대로 -1이 아니라면 검색어가 있다는 뜻이니 ""(빈칸)을 줘서 다시 보이게 합니다.
        });
    }
    document
        .getElementById("filter-search")
        .addEventListener("keyup", filter);
});