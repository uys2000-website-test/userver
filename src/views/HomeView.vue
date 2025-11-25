<template>
  <div>
    <div class="flex flex-col p-4 w-fit">
      <input class="input" type="text" v-model="auth.username">
      <input class="input" type="text" v-model="auth.password">
      <input type="button" value="register" @click="register">
      <input type="button" value="login" @click="login">
    </div>
    <div class="flex flex-col p-4 w-fit">
      <input class="input" type="text" v-model="data.prefix">
      <input class="input" type="text" v-model="data.resource">
      <input class="input" type="text" v-model="data.body.id">
      <input class="input" type="text" v-model="data.body.col1">
      <input class="input" type="text" v-model="data.body.col2">
      <input type="button" value="get" @click="get">
      <input type="button" value="insert" @click="insert">
      <input type="button" value="Insert" @click="update">
      <input type="button" value="sdelete" @click="sdelete">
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
      data: {
        prefix: "prefix",
        resource: "resource",
        id: 0,
        body: {
          id: 0,
          col1: "col1",
          col2: "col2"
        },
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
    get() {
      this.server.get(this.data).then(console.log)
    },
    insert() {
      this.server.insert(this.data).then(console.log)
    },
    update() {
      this.server.update(this.data).then(console.log)
    },
    sdelete() {
      this.server.delete(this.data).then(console.log)
    }
  },
  computed: {
    dataValue: {
      get() {
        return this.data
      },
      set(value: typeof this.data) {
        this.data = {
          prefix: value.resource,
          resource: value.resource,
          id: value.id,
          body: {
            id: value.id,
            col1: value.body.col1,
            col2: value.body.col1
          },
        }
      }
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
