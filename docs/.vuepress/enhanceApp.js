import APIEndpoints from './components/APIEndpoints.vue'
import APIDetails from './components/APIDetails.vue'

export default ({ Vue, router, siteData, isServer }) => {
  // Render endpoint sections before the router measures heading offsets.
  Vue.component('APIEndpoints', APIEndpoints)
  Vue.component('APIDetails', APIDetails)

  if (isServer || siteData.themeConfig.smoothScroll !== true) return
  document.documentElement.setAttribute('data-smooth-heading-scroll', '')

  const isSameDocument = (to, from) =>
    to.path === from.path && to.fullPath === from.fullPath.slice(0, from.fullPath.length - from.hash.length) + to.hash

  router.beforeEach((to, from, next) => {
    if (
      to.hash && isSameDocument(to, from) && to.hash !== window.location.hash &&
      !Vue.$vuepress.$get('disableScrollBehavior')
    ) {
      // Native fragment navigation releases the previous anchor retained by WebKit.
      next(false)
      window.location.hash = to.hash
    } else {
      next()
    }
  })

  const scrollBehavior = router.options.scrollBehavior
  router.options.scrollBehavior = (to, from, savedPosition) => {
    const state = window.history.state
    if (savedPosition && to.hash && isSameDocument(to, from) && (!state || !state.key)) {
      return false
    }
    const position = scrollBehavior(to, from, savedPosition)
    return position && { ...position, behavior: 'instant' }
  }
}
