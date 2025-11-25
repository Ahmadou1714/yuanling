<template>
  <footer class="bg-white/80 backdrop-blur-md border-t border-gray-200 dark:bg-gray-800/80 dark:border-gray-700">
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">缘灵 YuanLing</h3>
          <p class="text-gray-600 dark:text-gray-300">连接文化，分享故事，共创未来</p>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">探索</h4>
          <ul class="space-y-2">
            <li>
              <RouterLink
                to="/nature"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                自然与环境
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/culture"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                文化传承
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/games"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                文化游戏
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/forum"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                文化论坛
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/quiz"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                知识问答
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/leaderboard"
                class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
              >
                排行榜
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">关于我们</h4>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400">
                团队介绍
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400">
                联系我们
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400">
                加入我们
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">关注我们</h4>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
              <span class="sr-only">WeChat</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M21.502 19.525c1.524-1.105 2.498-2.738 2.498-4.554 0-3.326-3.237-6.023-7.229-6.023s-7.229 2.697-7.229 6.023c0 3.327 3.237 6.024 7.229 6.024.825 0 1.621-.117 2.36-.33l.212-.032c.139 0 .265.043.384.111l1.583.95.139.053c.128 0 .232-.104.232-.232l-.035-.145-.263-1.518-.03-.195c0-.129.043-.248.111-.384zm-12.787-4.639c0-3.871 3.773-7.016 8.429-7.016 4.649 0 8.428 3.145 8.428 7.016 0 3.871-3.779 7.017-8.428 7.017-.998 0-1.955-.176-2.839-.511l-2.911 1.745c-.209.125-.475-.039-.4-.269l.715-2.32c-1.839-1.208-2.994-3.352-2.994-5.662z"
                />
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
              <span class="sr-only">Weibo</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M10.098 20.323c-3.977 0-7.215-1.928-7.215-4.308 0-1.249 1.021-2.684 2.766-4.019 2.356-1.802 5.109-2.618 6.615-1.832.773.404 1.059 1.363.573 2.026-.174.238-.457.252-.85.173-.088-.018-.176-.034-.261-.034-1.297-.197-2.722.248-3.769 1.108-1.769 1.453-1.803 3.147-.116 3.899.877.391 1.883.398 2.874.023 2.944-1.115 4.992-4.264 4.992-7.711 0-2.814-2.291-4.6-5.63-4.6-1.10 0-2.291.127-3.516.375l-.121.023c-.279.053-.576.055-.73-.223-.168-.3-.044-.644.274-.87.393-.28 1.059-.499 1.836-.614.602-.089 1.209-.135 1.817-.135 4.361 0 7.398 2.365 7.398 5.762 0 4.106-2.558 7.821-6.117 9.097-.701.251-1.421.377-2.141.377zm-4.303-7.427c-1.105 1.021-1.711 2.039-1.711 2.885 0 1.557 2.56 2.927 5.834 2.927.601 0 1.225-.107 1.841-.32 2.931-1.051 5.083-4.251 5.083-7.566 0-2.538-2.288-4.381-6.016-4.381-.564 0-1.127.042-1.687.123-.644.095-1.171.262-1.446.467-.049.037-.15.149-.065.319.071.143.243.141.422.107l.121-.021c1.307-.262 2.551-.395 3.723-.395 2.748 0 4.549 1.343 4.549 3.219 0 2.896-1.766 5.691-4.238 6.686-.809.307-1.617.299-2.294-.002-1.203-.536-1.193-1.793.015-2.958.89-.729 2.126-1.108 3.276-.932.129.005.28.032.398.057.615.126 1.21.099 1.645-.335.698-.95.298-2.237-.733-2.794-1.871-.973-4.99-.066-7.641 1.931z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div class="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
        <p class="text-center text-gray-400 text-sm">© {{ new Date().getFullYear() }} YuanLing. 保留所有权利。</p>
      </div>
    </div>
  </footer>
</template>
