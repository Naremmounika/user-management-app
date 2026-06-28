export const mapUsers = (users) => {
  return users.map((user, index) => {
    const names = user.name.split(" ");

    return {
      id: user.id,
      firstName: names[0] || "",
      lastName: names.slice(1).join(" "),
      email: user.email,
      department:
        ["IT", "HR", "Finance", "Engineering", "Marketing"][index % 5],
    };
  });
};

export const sortUsers = (users, field, order) => {
  return [...users].sort((a, b) => {
    const first = a[field].toString().toLowerCase();
    const second = b[field].toString().toLowerCase();

    if (order === "asc") {
      return first.localeCompare(second);
    }

    return second.localeCompare(first);
  });
};