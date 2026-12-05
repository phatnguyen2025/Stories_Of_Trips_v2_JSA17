let storyForm = document.getElementById("storyForm");

// Lấy danh sách câu chuyện
let stories = JSON.parse(
    localStorage.getItem("stories")
) || [];

// Khi người dùng gửi câu chuyện
storyForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    if (!currentUser) {
        alert("Please register or log in first!");
        return;
    }

    let place = document.getElementById("place").value.trim();
    let comments = document.getElementById("comments").value.trim();

    if (place === "" || comments === "") {
        alert("Please fill in all fields!");
        return;
    }

    // Tạo câu chuyện mới
    let newStory = {
        username: currentUser.username,
        place: place,
        comments: comments
    };

    // Thêm câu chuyện vào danh sách
    stories.push(newStory);

    // Lưu vào Local Storage
    localStorage.setItem("stories", JSON.stringify(stories));

    alert("Your story has been saved!");

    storyForm.reset();

    document.getElementById("username").value =
        currentUser.username;

    displayStories();

});