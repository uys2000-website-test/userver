import { defineStore } from 'pinia'
import {
  UServer,
  type UAuthRegister,
  type UAuthLogin,
  type UServerConstructor,
  type UDataGet,
  type UDataPost,
} from '@uys2000/u-server'
export const useServerStore = defineStore('server', {
  state() {
    return {
      server: null as UServer | null,
    }
  },
  actions: {
    async init(parameters: UServerConstructor) {
      this.server = new UServer(parameters)
    },
    async register(parameters: UAuthRegister) {
      console.log(this.server)
      if (this.server?.auth) return this.server.auth.register(parameters)
      return false
    },
    async login(parameters: UAuthLogin) {
      console.log(this.server)
      if (this.server?.auth) return this.server.auth.login(parameters)
      return false
    },
    async get<T>(parameters: UDataGet) {
      console.log(this.server?.data)
      if (this.server?.data) return this.server.data.get<T>(parameters)
      return null
    },
    async post<T>(parameters: UDataPost<T>) {
      console.log(this.server?.data)
      if (this.server?.data) return this.server.data.post(parameters)
      return false
    },
  },
})
