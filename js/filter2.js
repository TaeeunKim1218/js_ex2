document.addEventListener("DOMContentLoaded", function(){
    const tagged = {};

    document.querySelectorAll("#gallery img").forEach(function(img){
        const tags = img.dataset.tags //HTML에 적힌 모습: data-tags="European Dish,Japanase Dish" 
                                    // 자바스크립트의 가방: dataset = { tags: "European Dish,Japanase Dish" }

        if (tags) {
            tags.split(",").forEach(function(tagName){ // 첫 번째 바퀴 돌 때: tagName 안에는 "European Dish"가 들어간다
                                                        // 두 번째 바퀴 돌 때: tagName 안에는 "Japanase Dish"가 들어간다
                if (tagged[tagName] == null){
                    tagged[tagName] = []; // 만약 tagged 서랍장에 지금 보고 있는 태그(예: "European Dish") 이름표가 붙은 칸이 아직 없다면(null),
                                            //  빈 배열([])을 만들어서 새로운 칸을 하나 만들어 준다
                } 
                tagged[tagName].push(img); // 해당 태그 이름이 붙은 칸에 지금 보고 있는 이미지(img)를 쏙 집어넣는다
            });
        }
    });
    // "all" 버튼(.first a)
    document.querySelectorAll(".first a").forEach(function(btn){ // .first 클래스 안에 있는 a 태그(All 버튼)를 찾아서, 
                                                                // 클릭(click)할 때마다 안쪽에 있는 코드를 실행하라고 이벤트(기능)를 달아줌.
        btn.addEventListener("click", function(e){ // 버튼 클릭시 다음 이벤트(함수)가 발생
            e.preventDefault(); // 너의 그 기본 성질(화면 튕김, 새로고침)을 무조건 멈춰
            document.querySelectorAll("#button li").forEach(li => { // 다른 카테고리 버튼(li)들을 싹 다 찾아서 
                li.classList.remove("active"); // 켜져 있던 불을 꺼버림. (active 클래스 삭제)
                                                // .classList : 자바스크립트로 HTML 요소의 디자인(CSS 클래스)을 조작할 때 쓴다
            });
            this.classList.add("active"); // this: 방금 내가 클릭한 "All 버튼"
            document.querySelectorAll("#gallery img").forEach(img => { // 갤러리 안의 모든 이미지(img)를 쫙 불러모아서
                img.style.display = ""; // 혹시라도 숨겨져 있던 이미지들의 display: "none"을 ""로 바꿔줌
            });
        });
    });

    // 태그 버튼 클릭(#button li)
    document.querySelectorAll("#button li").forEach(function(li){ // #button li를 하나씩 검사하겠다
        li.addEventListener("click", function(){ // #button li중 하나에 클릭이 감지된다면 다음을 실행
            // "전체" active 제거
            document.querySelectorAll(".first a").forEach(a =>{ // all버튼을 검사
                a.classList.remove("active")  // all버튼의 active 끄겠다
            });
            const tagName = this.textContent.trim(); // 클릭된 li의 (혹시 모를 양옆 공백을) 제거하고 tagName으로 저장(이름표)
            // active 처리
            this.classList.add("active"); // 클릭된 li 의 active 키겠다
            this.parentElement.querySelectorAll("li").forEach(sibling => { // 클릭된 li의 부모 ul의 li(즉 형제들) 전부 검사
                if (sibling !== this) sibling.classList.remove("active"); // li중에 클릭된 li(this)빼고 active 제거
            });
            // 전체 숨기기
            document.querySelectorAll("#gallery img").forEach(img => { // 이미지 전부 검사
                img.style.display = "none"; // 이미지를 전부 숨긴다
            });
            // 해당 태그만 보이기
            if (tagged[tagName]) { // 아까 저장한 이름표가 존재한다면
                tagged[tagName].forEach(img => { // 그 이름표를 단 img 정보를 검사
                    img.style.display = ""; // 그 이름표를 단 img를 보여줌
                });
            }
        });
    });

});