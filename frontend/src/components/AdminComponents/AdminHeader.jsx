import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';

import { useSelector, useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';
import { useAdminLogoutMutation } from '../../slices/adminApiSlice.js';
import { logout } from '../../slices/adminAuthSlice.js';

const AdminHeader = () => {

  const { adminInfo } = useSelector( (state) => state.adminAuth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [ logoutApiCall ] = useAdminLogoutMutation();

  const logOutHandler = async () => {

    try {
    
      await logoutApiCall().unwrap();

      dispatch( logout() );

      navigate( '/admin' );

    } catch (err) {

      console.log( err );

    }

  }

  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container>
          <Navbar.Brand 
            onClick={() => navigate('/')} 
            style={{ cursor: 'pointer' }}
          >
             Admin
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">

            <Nav className="ms-auto">

              { adminInfo ? (

                <>

                  <NavDropdown title={adminInfo.name} id="userName">

                    <NavDropdown.Item onClick={() => navigate('/admin/profile')}>
                      Profile
                    </NavDropdown.Item>

                    <NavDropdown.Item onClick={ logOutHandler }>
                      Logout
                    </NavDropdown.Item>

                  </NavDropdown>

                </>
                
              ) : (
                <>
                  <Nav.Link onClick={() => navigate('/admin/login')}>
                    
                  </Nav.Link>

                  <Nav.Link onClick={() => navigate('/admin/register')}>
                     
                  </Nav.Link>
                </>
              ) }

            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default AdminHeader;