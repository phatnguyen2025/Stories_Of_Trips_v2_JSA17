const form = document.getElementById('storyForm');
const list = document.getElementById('storiesList');
const message = document.getElementById('formMessage');

function getStories() {
  try {
    const value = JSON.parse(localStorage.getItem('stories') || '[]');
    return Array.isArray(value) ? value : [];
  } catch (_) { return []; }
}

function showStories() {
  const stories = getStories();
  list.replaceChildren();
  if (!stories.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Chưa có câu chuyện nào. Hãy viết câu chuyện đầu tiên của bạn!';
    list.append(empty);
    return;
  }
  stories.slice().reverse().forEach((story) => {
    const card = document.createElement('article');
    card.className = 'saved-card';
    const author = document.createElement('span');
    author.className = 'eyebrow';
    author.textContent = story.username || 'Người kể chuyện';
    const place = document.createElement('h3');
    place.textContent = story.place || '';
    const content = document.createElement('p');
    content.textContent = story.comments || '';
    card.append(author, place, content);
    list.append(card);
  });
}

try {
  const profile = JSON.parse(localStorage.getItem('tripProfile') || 'null');
  if (profile?.username) form.elements.username.value = profile.username;
} catch (_) { }

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const story = {
    username: form.elements.username.value.trim(),
    place: form.elements.place.value.trim(),
    comments: form.elements.comments.value.trim()
  };
  if (!story.username || !story.place || !story.comments) return;
  try {
    const stories = getStories();
    stories.push(story);
    localStorage.setItem('stories', JSON.stringify(stories));
    message.textContent = 'Đã lưu câu chuyện của bạn trên trình duyệt này.';
    form.elements.place.value = '';
    form.elements.comments.value = '';
    showStories();
  } catch (_) {
    message.textContent = 'Không thể lưu câu chuyện trên trình duyệt này.';
  }
});

showStories();
