import { Client, Databases, ID, Query } from "appwrite"

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(PROJECT_ID)
// console.log('client =>', client)

const database = new Databases(client)
// console.log('database =>', database)

export const updateSearchCount = async (searchTerm, movie) => {
  // console.log(PROJECT_ID, DATABASE_ID, COLLECTION_ID)
  // console.log('movie =>', searchTerm, movie)
  //todo: Use Appwrite SDK to check if the search term exists in the database
  try {
    const res = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('movie_id', movie.id),
    ])
    // console.log('res =>', res)
    //todo: If it does, update the count
    if (res.documents.length > 0) {
      const doc = res.documents[0]
      // console.log('doc search =>', doc)
      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: doc.count + 1
      })
      //todo: If it doesn't create a new document with the search term and count as 1 
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm,
        count: 1,
        movie_id: movie.id,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      })
    }
  } catch (error) {
    console.log(error)
  }
}

export const getTrendingMovies = async () => {
  try {
    const res = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count")
    ])
    // console.log('res trending =>', res)
    return res.documents
  } catch (error) {
    console.log(error)
  }
}