import React from 'react';
import './MobileMenu.scss';
import MyButton from 'components/UI/MyButton/MyButton';
import Socials from 'components/Socials/Socials';
import { useTranslation } from 'react-i18next';

const MobileMenu = ({ burger, setBurger }) => {
    const { t } = useTranslation();

    const closeBurger = () => {
        document.querySelector('body').classList.remove('no_scroll')
        setBurger(false);
    }

    return (
        <div className={"mobile_menu" + (burger ? " open" : "")}>
            <nav className="item-list">
                <div className='nav-item'>
                    <a onClick={closeBurger} className='text' href="#about">{t("nav.about")}</a>
                </div>
                <div className='nav-item'>
                    <a onClick={closeBurger} className='text' href="#skills">{t("nav.skills")}</a>
                </div>
                <div className='nav-item'>
                    <a onClick={closeBurger} className='text' href="#experience">{t("nav.experience")}</a>
                </div>
                <div className='nav-item'>
                    <a onClick={closeBurger} className='text' href="#projects">{t("nav.projects")}</a>
                </div>
                <div className='nav-item'>
                    <a onClick={closeBurger} className='text' href="#education">{t("nav.education")}</a>
                </div>
            </nav>

            <MyButton href="https://github.com/g-nik1ta">
                {t('header.github_profile')}
            </MyButton>
            <Socials />
        </div>
    )
}

export default MobileMenu;