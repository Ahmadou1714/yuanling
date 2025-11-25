import { createRouter, createWebHistory } from "vue-router";
import NatureView from "../views/NatureView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../views/HomeView.vue"),
      meta: {
        transition: "fade",
      },
    },
    {
      path: "/explore",
      name: "explore",
      component: () => import("../views/ExploreView.vue"),
      meta: {
        transition: "slide-right",
      },
    },
    {
      path: "/leaderboard",
      name: "leaderboard",
      component: () => import("../views/LeaderboardView.vue"),
      meta: {
        transition: "slide-left",
      },
    },
    {
      path: "/profile",
      name: "profile",
      component: () => import("../views/ProfileView.vue"),
      meta: {
        transition: "scale",
      },
    },
    {
      path: "/quiz",
      name: "quiz",
      component: () => import("../views/QuizView.vue"),
      meta: {
        transition: "slide-right",
        beforeEnter: () => {
          document.body.style.overflow = "hidden";
        },
        afterLeave: () => {
          document.body.style.overflow = "";
        },
      },
    },
    {
      path: "/forum",
      name: "forum",
      component: () => import("../views/ForumView.vue"),
      meta: {
        transition: "slide-left",
      },
    },
    {
      path: "/forum/post/:id",
      name: "post-detail",
      component: () => import("../views/PostDetailView.vue"),
      meta: {
        transition: "slide-right",
      },
    },
    {
      path: "/nature",
      name: "nature",
      component: NatureView,
      meta: {
        title: "自然与环境",
        icon: "🌿",
      },
    },
    {
      path: "/culture",
      name: "culture",
      component: () => import("../views/CultureView.vue"),
      meta: {
        title: "文化传承",
        icon: "🎨",
      },
    },
    {
      path: "/games",
      name: "games",
      component: () => import("../views/GamesView.vue"),
      meta: {
        title: "文化游戏",
        icon: "��",
      },
    },
    {
      path: "/games/:id",
      name: "game-play",
      component: () => import("../views/GamePlayView.vue"),
      meta: {
        title: "游戏",
        icon: "��",
      },
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (_to.hash) {
      return {
        el: _to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0, behavior: "smooth" };
  },
});

// Navigation Guards
router.beforeEach((_to, _from, next) => {
  // Réinitialiser les animations de particules
  const particles = document.querySelectorAll(".particle");
  particles.forEach((particle) => particle.remove());
  next();
});

export default router;
