const tabs = document.querySelectorAll('.tabheader__item');
const tabContent = document.querySelectorAll('.tab_content'); // <-- HTMLdagi nom TO‘G‘RI ekanini tekshiring!
const tabParent = document.querySelector('.tabheader__items');

function hideTabs() {
    tabContent.forEach(item => item.style.display = 'none');
    tabs.forEach(item => item.classList.remove('tabheader__item_active'));
}

function showTab(i = 0) {
    tabContent[i].style.display = 'flex';
    tabs[i].classList.add('tabheader__item_active');
    tabContent[i].classList.add('anime')
}

hideTabs();
showTab(0); // <-- 3 emas!

tabParent.addEventListener("click", (event) => {
    let target = event.target.closest('.tabheader__item');
    if (!target) return;

    tabs.forEach((tab, index) => {
        if (target === tab) {
            hideTabs();
            showTab(index);
        }
    });
});

const modalOpen = document.querySelectorAll(".phone")


console.log(modalOpen);



modalOpen.forEach(i =>{
    i.addEventListener("click",()=>{
        modal.classList.add('show')
        modal.classList.remove('hide')
    })
})