import axios from "axios";
import type { PostsResponse } from "../types/post";

export  async function getPosts() {
   
        const data = await axios.get<PostsResponse>("https://route-posts.routemisr.com/posts",
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}
    
export  async function getPostDetails(postId: string) {
   
        const data = await axios.get(`https://route-posts.routemisr.com/posts/${postId}`,
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}
export async function addPost(formData: FormData) {
   
        const data = await axios.post(`https://route-posts.routemisr.com/posts`, formData,
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}
export async function updatePost(postId: string, formData: FormData) {
   
        const data = await axios.put(`https://route-posts.routemisr.com/posts/${postId}`, formData,
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}
export async function deletePost(postId: string) {
   
        const data = await axios.delete(`https://route-posts.routemisr.com/posts/${postId}`,
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}



    