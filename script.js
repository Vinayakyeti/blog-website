const comments = JSON.parse(localStorage.getItem('blogComments')) || {};

document.querySelectorAll('.comment-form').forEach(form => {
    form.addEventListener('submit', e => {
        e.preventDefault();
        const postId = form.dataset.post;
        const name = form.querySelector('input').value.trim();
        const text = form.querySelector('textarea').value.trim();
        
        if (!name || !text) {
            alert('Please fill in both name and comment');
            return;
        }
        
        if (!comments[postId]) comments[postId] = [];
        comments[postId].push({ name, text, date: new Date().toLocaleDateString() });
        localStorage.setItem('blogComments', JSON.stringify(comments));
        
        displayComments(postId);
        form.reset();
    });
});

function displayComments(postId) {
    const post = document.querySelector(`#${postId}`);
    const list = post.querySelector('.comments-list');
    list.innerHTML = '';
    
    if (comments[postId] && comments[postId].length > 0) {
        comments[postId].forEach(comment => {
            const div = document.createElement('div');
            div.className = 'comment';
            div.innerHTML = `
                <div class="comment-author">${comment.name} - ${comment.date}</div>
                <div class="comment-text">${comment.text}</div>
            `;
            list.appendChild(div);
        });
    }
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

['post1', 'post2', 'post3'].forEach(displayComments);
