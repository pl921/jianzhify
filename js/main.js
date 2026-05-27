document.addEventListener('DOMContentLoaded', function () {

    // ==============================================
    // 1. 移动端汉堡菜单交互（原有增强）
    // ==============================================
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    hamburgerBtn.addEventListener('click', function () {
        navMenu.classList.toggle('show');
        this.classList.toggle('active');
    });

    // 点击菜单链接自动关闭菜单
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            hamburgerBtn.classList.remove('active');
        });
    });

    // ==============================================
    // 2. 导航菜单 当前页面高亮（核心）
    // ==============================================
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-menu a').forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        }
    });

    // ==============================================
    // 3. 滚动动画：页面滚动时显示元素（渐入效果）
    // ==============================================
    const fadeElements = document.querySelectorAll(
        '.intro-section, .work-card, .main-work, .people-card, .msg-item'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // ==============================================
    // 4. 剪纸作品页 —— 点击作品卡片 展开详情
    // ==============================================
    const workCards = document.querySelectorAll('.work-card, .main-work');
    workCards.forEach(card => {
        card.style.cursor = 'pointer';

        card.addEventListener('click', function () {
            this.classList.toggle('expand');

            if (this.classList.contains('expand')) {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
            } else {
                this.style.transform = this.classList.contains('main-work')
                    ? 'none'
                    : 'translateY(0)';
                this.style.boxShadow = '';
            }
        });
    });

    // ==============================================
    // 5. 作品页 —— 图片悬浮放大效果
    // ==============================================
    const workImgs = document.querySelectorAll('.work-card img, .main-work-img img');
    workImgs.forEach(img => {
        img.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.08)';
            this.style.transition = '0.4s ease';
        });
        img.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
        });
    });

    // ==============================================
    // 6. 剪纸介绍页 —— 点击板块 折叠/展开内容
    // ==============================================
    const introSections = document.querySelectorAll('.intro-section');
    introSections.forEach((section, index) => {
        const title = section.querySelector('.intro-head');
        const content = section.querySelector('.intro-content');

        if (title && content) {
            title.style.cursor = 'pointer';

            // 默认除了第一个都收起
            if (index !== 0) {
                content.style.maxHeight = '0';
                content.style.overflow = 'hidden';
                content.style.transition = 'max-height 0.4s ease';
            }

            title.addEventListener('click', () => {
                if (content.style.maxHeight === '0px' || !content.style.maxHeight) {
                    content.style.maxHeight = content.scrollHeight + 500 + 'px';
                } else {
                    content.style.maxHeight = '0px';
                }
            });
        }
    });

    // ==============================================
    // 7. 留言表单提交增强动画
    // ==============================================
    const msgForm = document.getElementById('msgForm');
    if (msgForm) {
        msgForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let name = document.getElementById('username').value.trim();
            let content = document.getElementById('content').value.trim();

            if (!name || !content) {
                alert('请填写完整信息');
                return;
            }

            // 提交按钮动画
            const btn = this.querySelector('.btn');
            btn.style.background = '#28a745';
            btn.textContent = '发布中...';

            setTimeout(() => {
                let time = new Date().toLocaleDateString();
                let msgItem = document.createElement('div');
                msgItem.className = 'msg-item';
                msgItem.innerHTML = `<strong>${name} ${time}</strong><p>${content}</p>`;

                // 新留言渐入动画
                msgItem.style.opacity = '0';
                msgItem.style.transform = 'translateY(20px)';
                msgItem.style.transition = '0.5s ease';

                document.getElementById('msgList').prepend(msgItem);

                // 动画显示
                setTimeout(() => {
                    msgItem.style.opacity = '1';
                    msgItem.style.transform = 'translateY(0)';
                }, 100);

                this.reset();
                btn.textContent = '发布留言';
                btn.style.background = '#c71c2c';
                alert('留言发布成功！');
            }, 600);
        });
    }

    // ==============================================
    // 8. 返回顶部按钮（增强动画）
    // ==============================================
    const backTop = document.getElementById('backTop');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backTop.classList.add('show');
            backTop.style.opacity = '1';
        } else {
            backTop.classList.remove('show');
            backTop.style.opacity = '0';
        }
    });

    backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==============================================
    // 9. 导航栏滚动变色（增强交互）
    // ==============================================
    const navBox = document.querySelector('.nav-box');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navBox.style.background = '#a81522';
            navBox.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            navBox.style.background = '#c71c2c';
            navBox.style.boxShadow = '0 3px 15px rgba(0,0,0,0.15)';
        }
    });

});