import { useState } from 'react';
import { 
  Layout, 
  Menu, 
  Button, 
  Drawer,
  Avatar,
  Space,
  Divider
} from 'antd';
import { 
  MenuOutlined, 
  UserOutlined,
  HomeOutlined,
  ReadOutlined,
  TagOutlined,
} from '@ant-design/icons';
import './header.css';
import { Link } from 'react-router-dom';

const { Header: AntHeader } = Layout;

const Header = (data) => {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [currentMenu, setCurrentMenu] = useState('home');

  const languages = data['data']['languages']
  const language = data['data']['language']
  const setLanguage = data['data']['setLanguage']
  const handleMenuClick = ({ key }) => {
    setCurrentMenu(key);
    setMobileMenuVisible(false);
  };

  return (
    <AntHeader className="blog-header">
      <div className="blog-brand">
        <div className="logo">
          <ReadOutlined />
        </div>
        <div className="blog-title">
          <Link to='/'>
          <h1>{languages[language]["products"]} </h1>
          </Link>
        </div>
      </div>

    

      <div className="user-section">
        <Space>
          <Button type="text" className="login-btn">
            {languages[language]["login"]}
          </Button>
          <Button type="primary" className="register-btn">
            {languages[language]["signUp"]}
          </Button>
          <Button type="primary" className="register-btn" onClick={()=>{
            setLanguage("en"===language ? "fa" : "en")
          }}>
            {"en"===language ? "fa" : "en"}
          </Button>
          <Avatar size="default" icon={<UserOutlined />} className="user-avatar" />
        </Space>
      </div>

      <div className="mobile-menu-button">
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setMobileMenuVisible(true)}
          className="menu-toggle"
        />
      </div>

      <Drawer
        title={
          <div className="drawer-title">
            <ReadOutlined />
            <Link to='/'>
            <span>{languages[language]["products"]}</span>
            </Link>
          </div>
        }
        placement="left"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        className="mobile-drawer"
      > 
        <Divider />
      
        
        <Divider />
        
        <div className="mobile-user-section">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button block className="login-btn">
              {languages[language]["login"]}            </Button>
            <Button block type="primary" className="register-btn">
              {languages[language]["signUp"]}
            </Button>
          </Space>
        </div>
      </Drawer>
    </AntHeader>
  );
};

export default Header;