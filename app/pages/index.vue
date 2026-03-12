<script setup lang="ts">
import { client } from '~/utils/query-client';

const { data: posts, isLoading, error } = client.post.useFindMany();
const { data: users, isLoading: isLoadingUsers, error: errorUsers } = client.user.useFindMany();
const createPost = client.post.useCreate();
const createUser = client.user.useCreate();
</script>

<template>
  <div>
    <div v-if="isLoading">Loading...</div>
    <div v-if="error">Error: {{ error }}</div>
    <div v-if="posts">
      <div v-for="post in posts" :key="post.id">
        <ol>
          <li>{{ post.title }}</li>
          <li>{{ post.content }}</li>
          <li>{{ post.authorId }}</li>
        </ol>
      </div>
    </div>

    <div v-if="isLoadingUsers">Loading...</div>
    <div v-if="errorUsers">Error: {{ errorUsers }}</div>
    <div v-if="users">{{ users }}</div>

    <!-- <UButton @click="createUser.mutate({ data: { email: 'usuario@ejemplo.com' } })">Crear usuario</UButton> -->
    <UButton
      @click="createPost.mutate({ data: { title: 'Post 1', content: 'Content 1', authorId: 'cmmmlcshs0000cw7bdjip3gk3' } })">
      Crear post</UButton>
  </div>
</template>
