const SUPABASE_URL = 'https://minmjxzixfhutanvfanz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_CllYCB-bH8dmUc8e86_tHw_m1Sz5lPJ';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function enterEmployee() {
    const resultDiv0 = document.getElementById('result0');

    const rawId = document.getElementById('empId').value.trim();
    if (!rawId) {
        resultDiv0.innerHTML = "<p>PLEASE ENTER AN ID.</p>";
        return;
    }

    const rawname = document.getElementById('empname').value.trim();
    if (!rawname) {
        resultDiv0.innerHTML = "<p>PLEASE ENTER A NAME.</p>";
        return;
    }

    const rawsal = document.getElementById('empsal').value.trim();
    if (!rawsal) {
        resultDiv0.innerHTML = "<p>PLEASE ENTER SALARY.</p>";
        return;
    }

    const idValue = /^\d+$/.test(rawId) ? Number(rawId) : rawId;
    const salValue = Number(rawsal);

    if (Number.isNaN(salValue)) {
        resultDiv0.innerHTML = "<p style='color: red;'>PLEASE ENTER A VALID NUMBER FOR SALARY.</p>";
        return;
    }

    const { data, error } = await supabaseClient
        .from('employees')
        .insert([
            { id: idValue, name: rawname, salary: salValue }
        ])
        .select();

    if (error) {
        console.error('Supabase insert error:', error);
        resultDiv0.innerHTML = `<p style="color: red;">ERROR: ${error.message}</p>`;
        return;
    }

    resultDiv0.innerHTML = `<p style="color: green;">EMPLOYEE ADDED SUCCESSFULLY!</p>`;
}

async function fetchEmployee() {
    const rawId = document.getElementById('empId').value.trim();
    const resultDiv = document.getElementById('result');

    if (!rawId) {
        resultDiv.innerHTML = "<p>PLEASE ENTER AN ID.</p>";
        return;
    }

    const idValue = /^\d+$/.test(rawId) ? Number(rawId) : rawId;

    const { data, error } = await supabaseClient
        .from('employees')
        .select('id, name, salary')
        .eq('id', idValue)
        .maybeSingle();

    if (error) {
        console.error('Supabase query error:', error);
        resultDiv.innerHTML = `<p style="color: red;">ERROR: ${error.message}</p>`;
        return;
    }

    if (!data) {
        resultDiv.innerHTML = `<p style="color: red;">EMPLOYEE NOT FOUND</p>`;
        return;
    }

    resultDiv.innerHTML = `
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Salary:</strong> ${data.salary}</p>
    `;
}