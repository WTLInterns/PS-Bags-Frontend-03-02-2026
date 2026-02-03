// Test JWT token - paste your token here
const token = "eyJhbGciOiJIUzI1NiJ9..."; // Replace with your actual token

try {
    const parts = token.split('.');
    if (parts.length !== 3) {
        console.log('Invalid JWT format - should have 3 parts');
        console.log('Parts found:', parts.length);
    } else {
        const header = JSON.parse(atob(parts[0]));
        const payload = JSON.parse(atob(parts[1]));
        
        console.log('JWT Header:', header);
        console.log('JWT Payload:', payload);
        console.log('Expiration:', new Date(payload.exp * 1000));
        console.log('Current time:', new Date());
        console.log('Is expired:', payload.exp * 1000 < Date.now());
    }
} catch (e) {
    console.error('Error decoding token:', e);
}

// Test fetch request
fetch('http://localhost:8085/user/cart', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    }
})
.then(response => {
    console.log('Response status:', response.status);
    console.log('Response headers:', [...response.headers.entries()]);
    return response.text();
})
.then(body => {
    console.log('Response body:', body);
})
.catch(error => {
    console.error('Fetch error:', error);
});
