import { QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0, // θέλεις φρέσκα δεδομένα κάθε attempt
      retry: 1, // ελαφριά επαναπροσπάθεια σε failure
      refetchOnWindowFocus: false, // όχι αυτόματο refetch όταν επιστρέφει το παράθυρο
    },
  },
})
export default queryClient
