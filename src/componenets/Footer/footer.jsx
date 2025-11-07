// src/components/Header/Header.jsx
import styles from './footer.module.css';

import footer_logo_img from '../../assets/images/Логотип_футер.svg';
import pay_watiants_footer_img from '../../assets/images/pay_watiants_footer.png';
const Footer = () => {
  return (
    <footer>
        <div className={styles.footer_wrapper}>
            <div className={styles.left_footer_wrapper}>
                <div className={styles.left_footer}>
                    <div className={styles.left_footer_first_column}>
                        <img src={footer_logo_img} className={styles.footer_logo} alt ="футер лого" />
                        <div className={styles.sub_column_logo}>
                            Телефоны
                        </div>
                        <div className={styles.sub_column_information}>
                            8 800 535 35 35
                        </div>
                    </div>
                    <div className={styles.left_footer_two_column}>
                        <div className={styles.sub_column_logo}>
                            Электронная почта
                        </div>
                        <div className={styles.sub_column_information}>
                            zakovrmisha@gmail.com
                        </div>
                        <div className={styles.sub_column_logo}>
                            Адрес
                        </div>
                        <div className={styles.adress}>
                            проспект Космонавтов, 6Б, Барнаул, Алтайский край
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.right_footer_wrapper}>
                <div className={styles.footer_r}>
                    <div className={styles.right_footer_first_column}>
                        <div className={styles.registrition_autorization}>
                            <div className={styles.sub_column_logo_r}>
                                Помощь покупателю
                            </div>
                            <div className={styles.sub_column_information_right}>
                                Зарегистрироваться
                            </div>
                            <div className={styles.sub_column_information_right}>
                                Войти
                            </div>
                        </div>
                    </div>
                    <div className={styles.right_footer_two_column}>
                        <div className={styles.sub_column_logo}>
                            Способы оплаты
                        </div>
                        <img src={pay_watiants_footer_img} className={styles.payment_variants} alt ="футер лого"/>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
