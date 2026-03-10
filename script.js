// Toggle reply form visibility
function toggleReplyForm(commentId) {
    const repliesSection = document.getElementById('replies-' + commentId);
    const existingForm = repliesSection.querySelector('.reply-form');
    
    if (existingForm) {
        existingForm.remove();
    } else {
        const replyForm = document.createElement('div');
        replyForm.className = 'reply-form';
        replyForm.innerHTML = `
            <form onsubmit="submitReply(event, ${commentId})">
                <input type="text" class="reply-name" placeholder="Your Name" required>
                <textarea class="reply-text" placeholder="Write a reply..." required></textarea>
                <div class="reply-form-buttons">
                    <button type="submit" class="reply-submit-btn">Post Reply</button>
                    <button type="button" class="reply-cancel-btn" onclick="toggleReplyForm(${commentId})">Cancel</button>
                </div>
            </form>
        `;
        repliesSection.insertBefore(replyForm, repliesSection.firstChild);
        replyForm.querySelector('.reply-name').focus();
    }
}

// Submit reply
function submitReply(event, commentId) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.querySelector('.reply-name').value;
    const text = form.querySelector('.reply-text').value;
    
    if (name.trim() === '' || text.trim() === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    const repliesSection = document.getElementById('replies-' + commentId);
    const replyItem = document.createElement('div');
    replyItem.className = 'reply-item';
    
    const today = new Date();
    const timeString = today.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    });
    
    replyItem.innerHTML = `
        <h5>${escapeHtml(name)}</h5>
        <p>${escapeHtml(text)}</p>
        <span class="reply-date">${timeString}</span>
    `;
    
    repliesSection.appendChild(replyItem);
    form.remove();
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add comment to the list
function addComment(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const comment = document.getElementById('comment').value;
    
    if (name.trim() === '' || comment.trim() === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    const commentsList = document.getElementById('commentsList');
    
    const newComment = document.createElement('div');
    newComment.className = 'comment-item';
    
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    newComment.innerHTML = `
        <h4>${escapeHtml(name)}</h4>
        <p>${escapeHtml(comment)}</p>
        <span class="comment-date">${dateString}</span>
    `;
    
    commentsList.insertBefore(newComment, commentsList.firstChild);
    
    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('comment').value = '';
    
    // Show success message
    showAlert('Comment posted successfully!');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show alert messages
function showAlert(message) {
    alert(message);
}

// Add some interactivity to gallery items
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            console.log('Gallery item clicked!');
            // You can add lightbox functionality here
        });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            console.log('Escape key pressed');
        }
    });
});

// Add animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.about-text, .stat, .gallery-item, .comment-item');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
