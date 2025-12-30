console.log('团队管理系统加载完成！');

// 简单的登录功能示例
document.addEventListener('DOMContentLoaded', function() {
    const loginButton = document.querySelector('#login');
    if (loginButton) {
        loginButton.addEventListener('click', function() {
            const username = prompt('请输入用户名：');
            if (username) {
                alert(`欢迎，${username}！`);
            }
        });
    }
});