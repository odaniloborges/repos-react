import React, { useState, useEffect } from "react";
import styles from './Repolist.module.css';

const ReposList = ( {nomeUsuario} ) => {
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
            .then(response => response.json())
            .then(data => {
                setTimeout(() => {
                    setRepos(data);
                }, 1000);
            })
    }, [nomeUsuario])

    return (
        <ul className={styles.list}>
            {repos.map(repo => (
                <li key={repo.id} className={styles.listItem}>
                    <b>Nome:</b> <span className={styles.itemName}>{repo.name}</span>
                    <br />
                    <b>Linguagem:</b> <span className={styles.itemLanguage}>{repo.language}</span>
                    <br />
                    <b>URL:</b> <a className={styles.itemLink} href={repo.html_url} target="_blank" rel="noopener noreferrer">{repo.html_url}</a>
                </li>
            ))}
        </ul>
    )
}

export default ReposList;