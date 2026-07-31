<script setup>

import {reactive, ref, watch} from "vue";
import useFileStore from "../../store/file/useFileStore.js";
import usePostCreateStore from "../../store/post/usePostCreateStore.js";
import {useRoute, useRouter} from "vue-router";
import postCreateValidator from "../../util/validator/domain/post/postCreateValidator.js";
import ButtonComponent from "../../components/button/ButtonComponent.vue";
import {usePostStatisticsStore} from "../../store/post/usePostStatisticsStore.js";
import FileInputComponent from "../../components/input/FileInputComponent.vue";
import TextAreaComponent from "../../components/input/TextAreaComponent.vue";

const router = useRouter();
const fileStore = useFileStore();
const postCreateStore = usePostCreateStore();
const postStatisticsStore = usePostStatisticsStore();

const selectedFile = ref(null);
const preview = ref(null);
const createPostData = reactive({
  content: '',
  image: '',
});

const handleSubmit = async () => {
  try {
    createPostData.image = await fileStore.uploadFilePost(selectedFile.value);
    if (!createPostData.image) {
      alert("파일 업로드 실패");
      return;
    }
    const result = await postCreateStore.create(createPostData);
    postStatisticsStore.incrementPostCount();

    alert("게시물이 성공적으로 작성되었습니다.");
    router.replace(`/posts/${result.id}`);
  } catch (error) {
    alert('게시글 생성 실패');
  }
};

// 파일 변경 감시자
watch(selectedFile, async () => {
  if (selectedFile.value) {
    if (preview.value) {
      // 기존에 생성된 메모리 URL이 있다면 해제 (메모리 누수 방지)
      URL.revokeObjectURL(preview.value);
    }
    // 파일 객체를 브라우저에서 접근 가능한 임시URL로 변환
    preview.value = URL.createObjectURL(selectedFile.value);
  }
})

</script>

<template>
  <form @submit.prevent="handleSubmit">
    <TextAreaComponent
      :placeholder="'여기에 입력하세요...'"
      :readonly="false"
      :required="true"
      v-model="createPostData.content"
    ></TextAreaComponent>
          
    <FileInputComponent
      :required="true"
      v-model="selectedFile"
    ></FileInputComponent>

    <div class="preview"
         v-if="preview"
         :style="{backgroundImage: `url(${preview})`}"
    ></div>
    
    <ButtonComponent
      :btnType="'submit'"
      :btnStyle="'black'"
      :btnSize="'middle'"
      :btnContent="'create'"
    ></ButtonComponent>
  </form>
</template>

<style scoped>
form {
  padding: 20px;
  height: 600px;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.post-box {
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
}

.image-box {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preview {
  width: 200px;
  height: 200px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  border: 1px solid gray;
}
</style>