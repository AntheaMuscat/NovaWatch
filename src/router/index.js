import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Movies from '../views/Movies.vue'
import TVShows from '../views/TvShows.vue'
import AddItem from '../views/AddItem.vue'
import ItemDetails from '../views/ItemDetails.vue'
import Register from '../views/Register.vue'
import Login from '../views/Login.vue'
import MyList from '../views/MyList.vue'   

const routes = [
   { path: '/', component: Home },
   { path: '/movies', component: Movies },
   { path: '/tvshows', component: TVShows },
   { path: '/mylist', component: MyList },        
   { path: '/add', component: AddItem },
   { path: '/details/:id', component: ItemDetails },
   { path: '/login', component: Login },
   { path: '/register', component: Register }
]

export default createRouter({
   history: createWebHistory(import.meta.env.BASE_URL),
   routes
   ,scrollBehavior() {
      return { top: 0 }
   }

   
})


