<template>
    <div id="show-blogs">
        <h1>All Blog Articles</h1>
        <input id="search" type="text" v-model="search" placeholder="search blogs" />
        <div v-for="blog in filteredBlogs" :key="blog.id" class="single-blog">
            <router-link v-bind:to="'/blog/' + blog.id"><h2 v-rainbow>{{ toUppercase(blog.title) }}</h2></router-link>
            <article>{{ snippet(blog.content) }}</article>
        </div>
    </div>
</template>

<script>
import searchMixin from '../mixins/searchMixin';

export default {
    data(){
        return {
            blogs: [],
            search: ''
        }
    },
    created(){
        fetch('https://fb-test-app-1.firebaseio.com/posts.json').then(function(response){
            if (!response.ok) throw new Error('Failed to load posts');
            return response.json();
        }).then((data) => {
            var blogsArray = [];
            for (let key in data){
                data[key].id = key;
                blogsArray.push(data[key]);
            }
            this.blogs = blogsArray;
        });
    },
    methods: {
        toUppercase(value){
            return value.toUpperCase();
        },
        'snippet': function(value){
            return value.slice(0,100) + '...';
        }
    },
    directives: {
        'rainbow': {
            mounted(el){
                el.style.color = "#" + Math.random().toString().slice(2,8);
            }
        }
    },
    mixins: [searchMixin]
}
</script>

<style>
#show-blogs{
    max-width: 800px;
    margin: 0 auto;
}
.single-blog{
    padding: 20px;
    margin: 20px 0;
    box-sizing: border-box;
    background: #eee;
}
input[type="text"]{
    padding: 8px;
    width: 100%;
    box-sizing: border-box;
}
</style>
