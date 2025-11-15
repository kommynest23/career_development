import styles from './Authorization.module.scss';
import { FormEvent, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../../store/authSlice';
import { authService } from '../../services/authService';
import { Icons } from '../../assets/img/Icons';
import { RootState } from '../../store';
import { logout } from '../../store/authSlice'

function Authorization() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const token = await authService.login(formData);
      dispatch(setCredentials({ token, rememberMe }));
      navigate('/');
    } catch (error) {
      console.error('Ошибка входа:', error);
      alert('Ошибка входа. Проверьте логин и пароль.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [id === 'login' ? 'email' : id]: value 
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

 
  if (isAuthenticated) {
    return (
      <div className={styles.gradientBackground}>
        <div className={styles.authWindow}>
          <h1 className={styles.title}>Авторизация</h1>
          <div className={styles.form}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'green', marginBottom: '10px' }}>
                ✓ Вы успешно авторизованы
              </div>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Для выхода нажмите кнопку ниже
              </p>
            </div>
              
            <button 
              type="button" 
              className={styles.logoutButton}
              onClick={handleLogout}
            >
              Выйти
            </button>
          </div>
        </div>
      </div>
    );
  }  

  return (
    <div className={styles.gradientBackground}>
      <div className={styles.authWindow}>
        <h1 className={styles.title}>Авторизация</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="login">Логин</label>
            <input
              id="login"
              type="text"
              className={styles.inputField}
              autoComplete="username"
              placeholder="Введите почту"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Пароль</label>
            <div className={styles.passwordContainer}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className={styles.inputField}
                autoComplete="current-password"
                placeholder="Введите пароль"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className={styles.toggleButton}
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                {showPassword ? (
                  <img 
                    src={Icons.EyeOpen} 
                    alt="Скрыть пароль" 
                    className={styles.eyeIcon} 
                  />
                ) : (
                  <img 
                    src={Icons.EyeClosed} 
                    alt="Показать пароль" 
                    className={styles.eyeIcon} 
                  />
                )}
              </button>
            </div>
          </div>
          
          <div className={styles.rememberMe}>
            <label className={styles.customCheckbox}>
              <input
                id="rememberMe"
                type="checkbox"
                className={styles.checkboxInput}
                checked={rememberMe} 
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className={styles.checkmark}></span>
              Запомнить меня
            </label>
          </div>
          
          <button 
            type="submit" 
            className={styles.loginButton}
            disabled={loading}
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Authorization;