import { createFileRoute } from "@tanstack/react-router"
import {
  ShopeePerformanceDashboardPage,
  type ShopeeDashboardSearchState
} from "../../../components/incomes/shopee-dashboard/ShopeePerformanceDashboardPage"
import { validateShopeeDashboardSearch } from "../../../utils/shopeeDashboardSearch"

export const Route = createFileRoute("/shopee/incomes/")({
  component: RouteComponent,
  validateSearch: validateShopeeDashboardSearch
})

function RouteComponent() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()

  return (
    <ShopeePerformanceDashboardPage
      search={search}
      onSearchChange={(nextSearch, replace = true) =>
        navigate({
          search: {
            ...search,
            ...nextSearch
          } as ShopeeDashboardSearchState,
          replace
        })
      }
    />
  )
}
