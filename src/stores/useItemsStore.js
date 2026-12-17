import { defineStore } from 'pinia'
import { ref } from 'vue'
import { database } from '../services/firebase'
import { auth } from '../services/firebase'

import {
   collection,
   query,
   where,
   orderBy,
   onSnapshot,
   addDoc,
   updateDoc,
   deleteDoc,
   doc
} from 'firebase/firestore'


export const useItemsStore = defineStore('items', () => {
   const items = ref([]) // stores all items from the main 'catolog' collecyion
   const userItems = ref([]) // stores only the items saved by the current logged-in user

   //used to stop real0time listeners
   let unsubscribeItems = null
   let unsubscribeUserItems = null

   // Fetch all items from the 'items' (main catalog) collection in Firestore, ordered by year in descending order.
   const fetchAllItems = async () => {
      // stop any exisying linsteners
      if (unsubscribeItems) unsubscribeItems()

      // query to order by year
      const q = query(
         collection(database, 'items'),
         orderBy('year', 'desc')
      )
      
      // Listen for real-time updates to the items collection. 
      // A promise is used so the component can wait for the first data load.
      return await new Promise((resolve, reject) => {
         let isFirstSnapshot = true

         
         unsubscribeItems = onSnapshot(q, (snapshot) => {
            // convert to objects with id
            items.value = snapshot.docs.map(d => ({
               ...d.data(),
               id: d.id
            }))

            if (isFirstSnapshot) {
               // resolve the promise with the initial data on the first snapshot
               isFirstSnapshot = false
               resolve(items.value)
            }
         }, (error) => {
            reject(error)
         })
      })
   }

   // Fetch items saved by the currently logged-in user.
   const fetchUserItems = async () => {
      // Get the current authenticated user. If no user is logged in, 
      // clear the userItems state and return an empty array. 
      const user = auth.currentUser
      if (!user) {
         userItems.value = []
         return []
      }
      if (unsubscribeUserItems) unsubscribeUserItems() // stop any existing listener for user items

      // get only items where userId matches the current user's uid
      const q = query(
         collection(database, 'userItems'),
         where('userId', '==', user.uid)
      )

      // Listen for real-time updates to the user's items.
      return await new Promise((resolve, reject) => {
         let isFirstSnapshot = true

         unsubscribeUserItems = onSnapshot(q, (snapshot) => {
            userItems.value = snapshot.docs
               .map(d => ({
                  ...d.data(),
                  id: d.id
               }))
               const q = query(
                  collection(database, 'userItems'),
                  where('userId', '==', user.uid),
                  orderBy('addedAt', 'desc')
               )

            if (isFirstSnapshot) {
               isFirstSnapshot = false
               resolve(userItems.value)
            }
         }, (error) => {
            reject(error)
         })
      })
   }

   // Stop the real-time listener for all main catalog items.
   const stopItemsListener = () => {
      if (unsubscribeItems) unsubscribeItems()
      unsubscribeItems = null
   }

   // Stop the real-time listener for the user's saved items.
   const stopUserItemsListener = () => {
      if (unsubscribeUserItems) unsubscribeUserItems()
      unsubscribeUserItems = null
   }

   // Stop both firestore listeners
   const stopListeners = () => {
      stopItemsListener()
      stopUserItemsListener()
   }
   // Add a new item to tthe main items catalog collection.
   const addItem = async (newItem) => {
      const docRef = await addDoc(collection(database, 'items'), {
         ...newItem,
         addedAt: new Date().toISOString()
      })
      return docRef.id // return the new document ID
   }

   const updateItem = async (id, updatedData) => { //update exisiting item in main catalog
      if (!id) throw new Error('Invalid ID')
      await updateDoc(doc(database, 'items', id), updatedData)
   }

   const deleteItem = async (id) => { // delete item from main catalog
      if (!id || typeof id !== 'string') {
         console.error('deleteItem called with invalid ID:', id)
         throw new Error('Cannot delete: invalid ID')
      }

      try {
         await deleteDoc(doc(database, 'items', id))
         console.log('Item deleted successfully:', id)
      } catch (err) {
         console.error('Delete failed:', err)
         throw new Error('Failed to delete item')
      }
   }

   const addToMyList = async (item) => { // add item to logged in user's list (userItems collection)
      const user = auth.currentUser
      if (!user) throw new Error('User not authenticated')
      await addDoc(collection(database, 'userItems'), {
         ...item,
         userId: user.uid,
         addedAt: new Date().toISOString()
      })
   }

   const removeFromMyList = async (userItemId) => { // delete from userItems collection
      if (!userItemId) return
      await deleteDoc(doc(database, 'userItems', userItemId))
   }

   const updateUserItem = async (userItemId, updatedData) => { // update item in userItems collection (e.g. to change status or rating)
      if (!userItemId) throw new Error('Invalid ID')
      await updateDoc(doc(database, 'userItems', userItemId), updatedData)
   }

   return {
      items,
      userItems,
      fetchAllItems,
      fetchUserItems,
      stopItemsListener,
      stopUserItemsListener,
      stopListeners,
      addItem,
      updateItem,
      deleteItem,
      addToMyList,
      removeFromMyList,
      updateUserItem
   }
})