import axios from 'axios'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll } from 'vitest'

axios.defaults.baseURL = `${import.meta.env.VITE_API_SERVER}/`

axios.interceptors.request.use((axiosConfig) => {
  axiosConfig.url += '/'
  return axiosConfig
})

const server = setupServer()

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

//  Close server after all tests
afterAll(() => server.close())

// Reset handlers after each test `important for test isolation`
afterEach(() => server.resetHandlers())
