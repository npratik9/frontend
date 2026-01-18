// import { useEffect } from "react"
import { useParams, useSearchParams } from "react-router"

const TestPage = () => {
  // params 
  const params = useParams()

  const [query, setQuery] = useSearchParams()


  // useEffect(() => {
  //   setTimeout(() => {
  //     setQuery({
  //       search: "Sandesh"
  //     })
  //   }, 5000)
  // }, [])

  return (
    <>
      <p>Slug: {params.slug}</p>
      <p>Query: {query.get('search')}</p>

      <button onClick={() => {
        setQuery({
          search: "Sandesh"
        })
      }}>
        Set Search params to "sandesh"
      </button>
    </>
  );
}

export default TestPage