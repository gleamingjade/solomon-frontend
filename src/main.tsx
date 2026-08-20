import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import {RootLayout} from './routes/RootLayout'
import {HomeScreen} from './routes/HomeScreen'
import {ChatScreen} from './routes/ChatScreen'

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                index: true,
                element: <HomeScreen/>
            },
            {
                path: 'chat/:chatId',
                element: <ChatScreen/>
            },
        ],
    },
])

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
