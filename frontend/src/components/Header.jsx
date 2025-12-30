import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaSignInAlt, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';

import { useSelector, useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';
import { useLogoutMutation } from '../slices/userApiSlice.js';
import { logout } from '../slices/authSlice.js';

const Header = () => {

  const { userInfo } = useSelector( (state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [ logoutApiCall ] = useLogoutMutation();

  const logOutHandler = async () => {

    try {
    
      await logoutApiCall().unwrap();

      dispatch( logout() );

      navigate( '/' );

    } catch (err) {

      console.log( err );

    }

  }

  return (
    <header>
      <Navbar 
        expand="lg" 
        collapseOnSelect
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}
        variant="dark"
      >
        <Container>
          <LinkContainer to="/">
            <Navbar.Brand style={{ 
              fontWeight: 'bold', 
              fontSize: '1.5rem',
              letterSpacing: '0.5px',
              cursor: 'pointer'
            }}>
              🔐 Users Management System
            </Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">

            <Nav className="ms-auto">

              { userInfo ? (

                <>

                  <NavDropdown 
                    title={
                      <span style={{ fontWeight: '500' }}>
                        <FaUser style={{ marginRight: '8px' }} />
                        {userInfo.name}
                      </span>
                    } 
                    id="userName"
                    style={{ fontWeight: '500' }}
                  >

                    <LinkContainer to='/profile'>
                      <NavDropdown.Item style={{ 
                        padding: '10px 20px',
                        transition: 'all 0.2s'
                      }}>
                        👤 Profile
                      </NavDropdown.Item>
                    </LinkContainer>

                    <NavDropdown.Divider />

                    <NavDropdown.Item 
                      onClick={ logOutHandler }
                      style={{ 
                        padding: '10px 20px',
                        color: '#dc3545',
                        transition: 'all 0.2s'
                      }}
                    >
                      🚪 Logout
                    </NavDropdown.Item>

                  </NavDropdown>

                </>
                
              ) : (
                <>
                  <LinkContainer to="/login">
                    <Nav.Link style={{ 
                      fontWeight: '500',
                      marginRight: '10px',
                      padding: '8px 15px',
                      borderRadius: '5px',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}>
                     
                    </Nav.Link>
                  </LinkContainer>

                  <LinkContainer to="/register">
                    <Nav.Link style={{ 
                      fontWeight: '500',
                      padding: '8px 15px',
                      borderRadius: '5px',
                      border: '2px solid white',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'white';
                      e.target.style.color = '#667eea';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = 'white';
                    }}>
                   
                    </Nav.Link>
                  </LinkContainer>
                </>
              ) }

            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>

      <style>{`
        .dropdown-menu {
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          border: none;
          margin-top: 8px;
        }

        .dropdown-item:hover {
          background-color: #f8f9fa;
          transform: translateX(5px);
        }

        .navbar-brand:hover {
          transform: scale(1.05);
          transition: all 0.3s ease;
        }
      `}</style>
    </header>
  );
};

export default Header;