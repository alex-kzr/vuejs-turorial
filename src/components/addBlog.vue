<template>
  <div id="add-blog">
      <h2>Add a New Blog Post</h2>
      <form v-if="!submitted">
          <label>Blog Title:</label>
          <input type="text" v-model.lazy="blog.title" required />
          <label>Blog Content:</label>
          <textarea v-model.lazy="blog.content"></textarea>
          <div id="checkboxes">
              <label>Ninjas</label>
              <input type="checkbox" value="ninjas" v-model="blog.categories" />
              <label>Wizards</label>
              <input type="checkbox" value="wizards" v-model="blog.categories" />
              <label>Mario</label>
              <input type="checkbox" value="mario" v-model="blog.categories" />
              <label>Cheese</label>
              <input type="checkbox" value="cheese" v-model="blog.categories" />
          </div>
          <label>Author:</label>
          <select v-model="blog.author">
              <option v-for="author in authors">{{ author }}</option>
          </select>
          <button v-on:click.prevent="post">Add Blog</button>
      </form>
      <div v-if="submitted">
          <h3>Thanks for adding your post</h3>
      </div>
      <div id="preview">
          <h3>Preview Blog</h3>
          <p>Blog title: {{ blog.title }}</p>
          <p>Blog content:</p>
          <p>{{ blog.content }}</p>
          <p>Blog categories:</p>
          <ul>
              <li v-for="category in blog.categories">{{ category }}</li>
          </ul>
          <p>Author: {{ blog.author }}</p>
      </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      blog: {
        title: '',
        content: '',
        categories: [],
        author: ''
      },
      authors: ['The Net Ninja', 'The Angular Avenger', 'The Vue Vindicator'],
      submitted: false
    }
  },
  methods: {
    post: function(){
        fetch('https://fb-test-app-1.firebaseio.com/posts.json', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.blog)
        }).then((response) => {
            if (!response.ok) throw new Error('Failed to create post');
            this.submitted = true;
        });
    }
  }
}
</script>

<style>
#add-blog *{
    box-sizing: border-box;
}
#add-blog{
    margin: 20px auto;
    max-width: 500px;
}
label{
    display: block;
    margin: 20px 0 10px;
}
input[type="text"], textarea{
    display: block;
    width: 100%;
    padding: 8px;
    font-family: 'Nunito';
    font-weight: 600;
}
#preview{
    padding: 10px 20px;
    border: 1px dotted #ccc;
    margin: 30px 0;
}
h3{
    margin-top: 10px;
}
#checkboxes input{
    display: inline-block;
    margin-right: 10px;
}
#checkboxes label{
    display: inline-block;
}
</style>
