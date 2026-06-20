import { createRouter, createRoute, createRootRoute, RouterProvider, redirect } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import Layout from '@/pages/Layout'
import AuthPage from '@/pages/AuthPage'
import DashboardPage from '@/pages/DashboardPage'
import SprintConfigPage from '@/pages/SprintConfigPage'
import UploadPage from '@/pages/UploadPage'
import EscalationsPage from '@/pages/EscalationsPage'
import RisksPage from '@/pages/RisksPage'
import AutomationPage from '@/pages/AutomationPage'
import KpisPage from '@/pages/KpisPage'
import ReportPage from '@/pages/ReportPage'

const queryClient = new QueryClient()

const rootRoute = createRootRoute()

const authRoute = createRoute({ getParentRoute: () => rootRoute, path: '/auth', component: AuthPage })

const indexRoute = createRoute({
  getParentRoute: () => rootRoute, path: '/',
  beforeLoad: () => { throw redirect({ to: '/dashboard' }) }
})

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute, id: 'layout',
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession()
    if (!data.session) throw redirect({ to: '/auth' })
  },
  component: Layout,
})

const dashboardRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/dashboard', component: DashboardPage })
const sprintRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/sprint-config', component: SprintConfigPage })
const uploadRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/upload', component: UploadPage })
const escalationsRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/escalations', component: EscalationsPage })
const risksRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/risks', component: RisksPage })
const automationRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/automation', component: AutomationPage })
const kpisRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/kpis', component: KpisPage })
const reportRoute = createRoute({ getParentRoute: () => layoutRoute, path: '/report', component: ReportPage })

const routeTree = rootRoute.addChildren([
  indexRoute, authRoute,
  layoutRoute.addChildren([dashboardRoute, sprintRoute, uploadRoute, escalationsRoute, risksRoute, automationRoute, kpisRoute, reportRoute])
])

const router = createRouter({ routeTree, defaultPreload: 'intent' })

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
