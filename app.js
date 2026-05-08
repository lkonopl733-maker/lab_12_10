// Отримання елементів
const usernameInput = document.querySelector("#username");

const searchBtn = document.querySelector("#search-btn");

const profile = document.querySelector("#profile");

// Обробник кнопки
searchBtn.addEventListener("click", getProfile);

// Асинхронна функція
async function getProfile() {
  // Отримання username
  const username = usernameInput.value.trim();

  // Перевірка
  if (username === "") {
    profile.innerHTML = '<p class="error">Введіть username</p>';

    return;
  }

  try {
    // Запит до GitHub API
    const response = await fetch(`https://api.github.com/users/${username}`);

    // Якщо користувача нема
    if (!response.ok) {
      throw new Error("404");
    }

    // Перетворення у JSON
    const data = await response.json();

    // Виведення інформації
    profile.innerHTML = `
            <div class="profile-card">

                <img
                    src="${data.avatar_url}"
                    alt="Avatar"
                >

                <p>
                    <strong>Ім'я:</strong>
                    ${data.name || "Немає"}
                </p>

                <p>
                    <strong>Репозиторії:</strong>
                    ${data.public_repos}
                </p>

                <p>
                    <strong>Підписники:</strong>
                    ${data.followers}
                </p>

            </div>
        `;
  } catch (error) {
    // Помилка
    profile.innerHTML = '<p class="error">Користувача не знайдено</p>';
  }
}
