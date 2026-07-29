import {defineStore} from "pinia";
import myAxios from "../../api/myAxios.js";
import {ref} from "vue";

export const usePostStatisticsStore = defineStore('postStatisticsStore', () => {

  // 1. State
  const postCount = ref(0);
  
  // 2. Getter
  
  // 3. Actions
  const getUserPostCount = async () => {
    try {
      const url = `/api/posts/statistics/user-post-count`;
      
      const response = await myAxios.get(url);
      
      postCount.value = response.data.data.postCount;
    } catch (error) {
      console.error(error);
      postCount.value = '-';
    }
  }

  const incrementPostCount = () => {
    postCount.value++;
  };
  
  const decrementPostCount = () => {
    postCount.value--;
  };

  return {
    // 1. State
    postCount,
    // 2. Getter

    // 3. Actions
    getUserPostCount,
    incrementPostCount,
    decrementPostCount,
  }
});