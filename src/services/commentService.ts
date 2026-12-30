import axios from "axios";

export  async function getComments(postId: string) {
   
        const data = await axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments`,
           { headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }});
        return data;

   
}

export async function createComment(postId: string, content: string) {
    const formData = new FormData();
    formData.append("content", content);

    const data = await axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`,
        formData,
        { headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }});
    return data;
}

export async function updateComment(postId: string, commentId: string, content: string) {
    const formData = new FormData();
    formData.append("content", content);

    const data = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        formData,
        { headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }});
    return data;
}

export async function deleteComment(postId: string, commentId: string) {
    const data = await axios.delete(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        { headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }});
    return data;
}