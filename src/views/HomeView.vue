<template>
  <div>
    <div class="flex flex-col p-4 w-fit">
      <input class="input" type="text" v-model="auth.username">
      <input class="input" type="text" v-model="auth.password">
      <input type="button" value="register" @click="register">
      <input type="button" value="login" @click="login">
    </div>
    <div class="flex flex-col p-4 w-fit">
      <input class="input" type="text" v-model="postData.table">
      <input class="input" type="text" v-model="postData.body.name">
      <input class="input" type="text" v-model="postData.body.value">
      <input type="button" value="post" @click="post">
      <input type="button" value="get" @click="get">
    </div>
  </div>
</template>

<script lang="ts">
import { useServerStore } from '@/stores/userver';

export default {
  data() {
    return {
      auth: {
        username: "",
        password: ""
      },
      postData: {
        table: "albion",
        body: {
          name: "name",
          value: "value"
        }
      },
      server: useServerStore()
    }
  },
  methods: {
    register() {
      this.server.register(this.auth).then(console.log)
    },
    login() {
      this.server.login(this.auth).then(console.log)
    },
    post() {
      this.server.post(this.postData).then(console.log)
    },
    get() {
      this.server.get(this.postData).then(console.log)
    }
  },
  mounted() {
    this.server.init({
      protocol: "http://",
      host: 'localhost:8000/',
      headers: { "Content-Type": "application/json" },
      setToken: (token: string) => {
        localStorage.setItem("atoken", token)
      },
      getToken: async () => {
        return localStorage.getItem('atoken') ?? undefined
      }
    })
  }
}
</script>
