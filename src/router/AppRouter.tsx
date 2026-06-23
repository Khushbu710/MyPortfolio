import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomeLayout from '../components/HomeLayout'
import InnerLayout from '../components/InnerLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import Workbench from '../pages/Workbench'
import Toolbox from '../pages/Toolbox'
import FindMe from '../pages/FindMe'
import { ROUTES } from './routes'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home — headerless */}
        <Route element={<HomeLayout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
        </Route>

        {/* Inner pages — ← Home only, no full navbar */}
        <Route element={<InnerLayout />}>
          <Route path={ROUTES.ABOUT}     element={<About />} />
          <Route path={ROUTES.WORKBENCH} element={<Workbench />} />
          <Route path={ROUTES.TOOLBOX}   element={<Toolbox />} />
          <Route path={ROUTES.FIND_ME}   element={<FindMe />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}