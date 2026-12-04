
const posts = [
    {
        id: 1,
        title: "My Journey into Programming",
        category: "Programming",
        date: "December 1, 2026",
        image: "images/post-one.jpg",
        excerpt: "A little story about how I started learning programming and my experiences so far.",
        content: `
            <p>This is where the introduction to the blog post will appear.</p>

            <h2>How It All Started</h2>
            <p>This section contains the main story information about the topic.</p>

            <h2>What I Have Learned</h2>
            <p>Here we can discuss the lessons, experiences and challenges encountered along the way.</p>

            <h2>Final Thoughts</h2>
            <p>This is where the article concludes with final thoughts and reflections.</p>
        `
    },

    {
        id: 2,
        title: "What I Am Learning Today",
        category: "Learning",
        date: "December 3, 2026",
        image: "",
        excerpt: "Sharing some of the interesting things I've been learning about technology.",
        content: `
            <p>Today, I'm sharing some of the interesting things I've been learning about technology.</p>

            <h2>What I'm Exploring</h2>
            <p>More details about my learning experience will go here.</p>

            <h2>Final Thoughts</h2>
            <p>Every day is an opportunity to learn something new.</p>
        `
    }
];


// DISPLAY BLOG POSTS ON THE HOMEPAGE

const blogContainer = document.getElementById("blog-container");

function displayPosts() {

    if (!blogContainer) {
        return;
    }

    posts.forEach(post => {

        const article = document.createElement("article");
        article.classList.add("blog-card");

        article.innerHTML = `
            ${post.image ? `<img src="${post.image}" alt="${post.title}">` : ""}

            <div class="blog-content">

                <p class="post-date">${post.date}</p>

                <h3>${post.title}</h3>

                <p>${post.excerpt}</p>

                <a href="post.html?id=${post.id}">Read More</a>

            </div>
        `;

        blogContainer.appendChild(article);

    });
}

displayPosts();


// DISPLAY A SINGLE BLOG POST

function displaySinglePost() {

    const postContainer = document.getElementById("single-post");

    if (!postContainer) {
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const postId = Number(urlParams.get("id"));

    const selectedPost = posts.find(post => post.id === postId);

    if (!selectedPost) {
        postContainer.innerHTML = `
            <div class="post-not-found">
                <h1>Ooooops! Post Not Found</h1>
                
                <p>The blog post you're looking for doesn't exist or may have been removed.</p>

                <a href="index.html#blog" class="back-to-blog">
                    &larr; Retrun to blog
                </a>    

            </div>
        `;

        return;
    }

    postContainer.querySelector(".post-category").textContent = selectedPost.category;

    postContainer.querySelector(".post-header h1").textContent = selectedPost.title;

    postContainer.querySelector(".post-date").textContent = selectedPost.date;

    const imageContainer = postContainer.querySelector(".post-featured-image");

    if (selectedPost.image) {

        const image = document.createElement("img");

        image.src = selectedPost.image;
        image.alt = selectedPost.title;

        imageContainer.appendChild(image);
    }

    postContainer.querySelector(".post-body").innerHTML = selectedPost.content;

}

displaySinglePost();
