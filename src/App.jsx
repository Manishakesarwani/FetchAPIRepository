import UseFetch from "./Fetch/UseFetch"

function App() {

  let url="https://api.escuelajs.co/api/v1/products";

  return (
    <>
      <UseFetch url={url} />
    </>
  )
}

export default App
