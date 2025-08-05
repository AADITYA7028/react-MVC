import Navbar from '../components/Navbar'

const Layout = ({ children }) => (
  <>
    <Navbar />
    <div style={{ padding: '1rem' }}>
      {children}
    </div>
  </>
)

export default Layout
