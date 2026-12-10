import React, { useState } from 'react';
import './Contacts.scss';
import SectionHead from 'components/SectionHead/SectionHead';
import MyButton from 'components/UI/MyButton/MyButton';
import { useTranslation } from 'react-i18next';
import Loader from 'components/UI/Loader/Loader';

// Адрес Cloudflare Worker'а, который пересылает заявку в Telegram (см. папку worker/).
// Экранирование и проверка полей теперь тоже там.
const CONTACT_ENDPOINT = process.env.REACT_APP_CONTACT_ENDPOINT;

const Contacts = () => {
    const { t } = useTranslation();
    const [loader, setLoader] = useState(false);
    const [error, setError] = useState(false);
    const [formValue, setFormValue] = useState({
        email: '',
        name: '',
        message: '',
        website: '' // поле-ловушка для ботов, человек его не видит
    })

    const changeValue = (e, type) => {
        setError(false);
        setFormValue(prevValue => {
            return {
                ...prevValue,
                [type]: e.target.value
            }
        })
    }

    const submitForm = async (e) => {
        e.preventDefault();

        try {
            setError(false);
            setLoader(true);

            const response = await fetch(CONTACT_ENDPOINT, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formValue)
            })

            if (response.ok) {
                document.querySelector("body").classList.add("no_scroll");
                document.querySelector('.modal_wrapper.form-success').classList.remove('hide')
                setFormValue({
                    email: '',
                    name: '',
                    message: '',
                    website: ''
                });
            } else {
                const responseObject = await response.json().catch(() => ({}));
                throw new Error(responseObject.error || `HTTP ${response.status}`);
            }

        } catch (error) {
            setError(true);
            console.error(error);
        } finally {
            setLoader(false);
        }
    }

    return (
        <section className='contacts_section container_box'>
            <SectionHead
                title={t('contacts.head.title')}
                subtitle={t('contacts.head.subtitle')}
            />
            <div className="form_wrapper">
                <h2 className="title">{t('contacts.email_me')} 🚀</h2>
                <form onSubmit={submitForm}>
                    <input
                        required={true}
                        value={formValue.email}
                        onChange={(e) => { changeValue(e, 'email') }}
                        name='email'
                        type="email"
                        placeholder={t('contacts.form.email')}
                    />
                    <input
                        required={true}
                        value={formValue.name}
                        onChange={(e) => { changeValue(e, 'name') }}
                        name='name'
                        type="text"
                        placeholder={t('contacts.form.text')}
                    />
                    <textarea
                        required={true}
                        value={formValue.message}
                        onChange={(e) => { changeValue(e, 'message') }}
                        name='message'
                        rows="3"
                        placeholder={t('contacts.form.message')}
                    />
                    <input
                        className='hp_field'
                        value={formValue.website}
                        onChange={(e) => { changeValue(e, 'website') }}
                        name='website'
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                    />
                    {
                        error && !loader &&
                        <span className="error">{t('contacts.form.error')}</span>
                    }
                    {
                        loader
                            ?
                            <div className='loader_wrapper'> <Loader /></div>
                            :
                            <MyButton rectangle={true} active={true} className="medium">
                                {t('contacts.form.send')}
                            </MyButton>
                    }
                </form>
            </div>
        </section>
    )
}

export default Contacts;