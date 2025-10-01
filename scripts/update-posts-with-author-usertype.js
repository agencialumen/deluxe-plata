// Script para atualizar posts existentes com o campo authorUserType
import { initializeApp } from "firebase/app"
import { getFirestore, collection, getDocs, doc, updateDoc } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBJqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJq",
  authDomain: "isabella-conteudos.firebaseapp.com",
  projectId: "isabella-conteudos",
  storageBucket: "isabella-conteudos.firebasestorage.app",
  messagingSenderId: "9126922855",
  appId: "1:9126922855:web:1b55a76e0929f1b1e0e2c2",
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

async function updatePostsWithAuthorUserType() {
  try {
    console.log("[v0] Iniciando atualização dos posts...")

    // Buscar todos os posts
    const postsRef = collection(db, "posts")
    const postsSnapshot = await getDocs(postsRef)

    console.log(`[v0] Encontrados ${postsSnapshot.size} posts para verificar`)

    // Buscar todos os usuários para mapear userType
    const usersRef = collection(db, "users")
    const usersSnapshot = await getDocs(usersRef)

    const userTypeMap = new Map()
    usersSnapshot.docs.forEach((doc) => {
      const userData = doc.data()
      if (userData.username) {
        userTypeMap.set(userData.username, userData.userType || "user")
      }
    })

    console.log(`[v0] Mapeados ${userTypeMap.size} usuários`)

    let updatedCount = 0

    // Atualizar posts que não têm authorUserType
    for (const postDoc of postsSnapshot.docs) {
      const postData = postDoc.data()

      // Se o post já tem authorUserType, pular
      if (postData.authorUserType) {
        continue
      }

      // Determinar o userType baseado no username do autor
      let authorUserType = "user" // padrão

      if (postData.authorUsername) {
        const mappedUserType = userTypeMap.get(postData.authorUsername)
        if (mappedUserType) {
          authorUserType = mappedUserType
        }

        // Casos especiais conhecidos
        if (postData.authorUsername === "isabellelua") {
          authorUserType = "creator"
        }
        if (postData.authorUsername === "Loira") {
          authorUserType = "creator"
        }
      }

      // Atualizar o post
      await updateDoc(doc(db, "posts", postDoc.id), {
        authorUserType: authorUserType,
      })

      updatedCount++
      console.log(`[v0] Post ${postDoc.id} atualizado: ${postData.authorUsername} -> ${authorUserType}`)
    }

    console.log(`[v0] Atualização concluída! ${updatedCount} posts foram atualizados.`)
  } catch (error) {
    console.error("[v0] Erro durante a atualização:", error)
  }
}

// Executar o script
updatePostsWithAuthorUserType()
