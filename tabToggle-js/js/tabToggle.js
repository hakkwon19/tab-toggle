const ul = document.querySelector('.tab-nav ul');

ul.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') {
    // 删除原有的active类
    document.querySelector('.tab-nav .active').classList.remove('active');
    // 给真正被点击的元素添加active类
    e.target.classList.add('active');
    
    // 下面大盒子模块
    const id = +e.target.dataset.id;  // ⚠️e.target.dataset.id是string类型，要转成number，不然下面的id + 1，就会变成字符串拼接了
    
    // 移除原有的 active类
    document.querySelector('.tab-content .active').classList.remove('active');
    document.querySelector(`.tab-content .item:nth-child(${id + 1})`).classList.add('active');
    
  }
})
