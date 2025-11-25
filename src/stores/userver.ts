import { defineStore } from 'pinia'
import {
  UServer,
  type UAuthRegister,
  type UAuthLogin,
  type UServerConstructor,
  type UDataGet,
  type UDataInsert,
  type UDataUpdate,
  type UDataDelete,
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
    async insert<T>(parameters: UDataInsert<T>) {
      console.log(this.server?.data)
      if (this.server?.data) return this.server.data.insert(parameters)
      return false
    },
    async update<T>(parameters: UDataUpdate<T>) {
      console.log(this.server?.data)
      if (this.server?.data) return this.server.data.update(parameters)
      return false
    },
    async delete(parameters: UDataDelete) {
      console.log(this.server?.data)
      if (this.server?.data) return this.server.data.delete(parameters)
      return false
    },
  },
})
