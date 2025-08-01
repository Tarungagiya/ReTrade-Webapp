import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import PostItem from './components/PostItem'
import Electronics from './components/Category/Electronics'
import Furniture from './components/Category/Furniture'
import Clothing from './components/Category/Clothing'
import Books from './components/Category/Books'
import Sports from './components/Category/Sports'
import Vehicles from './components/Category/Vehicles'
import ViewItems from './components/ViewItems'
import ShowMessages from './components/ShowMessages'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import Login from './components/Login'
import { useEffect } from 'react'
import { setUser } from './store/StoreSlice'
import SingleItem from './components/SingleItem'

function App() {

  const user = useSelector(store => store.storeSlice.user)
  const dispatch = useDispatch()

  useEffect(() => {
    const data = localStorage.getItem("user")
    if (data) {
      const parsedUser = JSON.parse(data)
      const currentTime = new Date().getTime()
      const timeDifference = currentTime - parsedUser.loginTime
      const TWO_DAYS = 2 * 24 * 60 * 60 * 1000

      if (timeDifference < TWO_DAYS) {
        dispatch(setUser(parsedUser))
      } else {
        localStorage.removeItem("user")
      }
    }
  }, [])

  return (
    <BrowserRouter>
      {
        user === null ? <Login /> : <>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/postitem' element={<PostItem />} />
            <Route path='/electronics' element={<Electronics />} />
            <Route path='/furniture' element={<Furniture />} />
            <Route path='/clothing' element={<Clothing />} />
            <Route path='/books' element={<Books />} />
            <Route path='/sports' element={<Sports />} />
            <Route path='/vehicles' element={<Vehicles />} />
            <Route path='/viewitems' element={<ViewItems />} />
            <Route path='/showmessages' element={<ShowMessages />} />
            <Route path='/singleitem/:id' element={<SingleItem />} />

          </Routes>
          <Footer />
        </>
      }
    </BrowserRouter>
  )
}

export default App