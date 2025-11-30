
import assert from 'node:assert';

const BASE_URL = 'http://localhost:4000';

async function runTests() {
    console.log('Starting backend tests...');

    // 1. Health Check
    try {
        const healthRes = await fetch(`${BASE_URL}/api/health`);
        assert.strictEqual(healthRes.status, 200, 'Health check failed');
        console.log('✅ Health check passed');
    } catch (err) {
        console.error('❌ Health check failed:', err);
        process.exit(1);
    }

    // 2. Google Auth Stub
    let googleToken: string;
    try {
        const authRes = await fetch(`${BASE_URL}/api/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken: 'stub_token' })
        });
        assert.strictEqual(authRes.status, 200, 'Google auth failed');
        const authData = await authRes.json();
        assert.ok(authData.accessToken, 'Access token missing');
        googleToken = authData.accessToken;
        console.log('✅ Google Auth passed');
    } catch (err) {
        console.error('❌ Google Auth failed:', err);
        process.exit(1);
    }

    // 3. Create Resume with Valid Template
    let resumeId: string;
    try {
        const createRes = await fetch(`${BASE_URL}/api/resumes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${googleToken}`
            },
            body: JSON.stringify({
                title: 'Test Resume',
                template: 'ats-clean', // Testing new template
                data: {
                    personal: { fullName: 'Test User', email: 'test@example.com', phone: '+919876543210', location: 'Test City' },
                    education: [], experience: [], skills: [], projects: [], certifications: [], languages: []
                }
            })
        });

        if (createRes.status !== 201) {
            const err = await createRes.text();
            throw new Error(`Create resume failed: ${createRes.status} ${err}`);
        }

        const resume = await createRes.json();
        assert.strictEqual(resume.template, 'ats-clean', 'Template mismatch');
        resumeId = resume.id;
        console.log('✅ Create resume (ats-clean) passed');
    } catch (err) {
        console.error('❌ Create resume failed:', err);
        process.exit(1);
    }

    // 4. Create Resume with Invalid Template
    try {
        const createRes = await fetch(`${BASE_URL}/api/resumes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${googleToken}`
            },
            body: JSON.stringify({
                title: 'Invalid Template Resume',
                template: 'invalid-template',
                data: { personal: { fullName: 'Test' }, education: [], experience: [], skills: [], projects: [], certifications: [], languages: [] }
            })
        });

        assert.strictEqual(createRes.status, 400, 'Should fail with 400 for invalid template');
        const errData = await createRes.json();
        assert.ok(errData.error.includes('Invalid template'), 'Error message mismatch');
        console.log('✅ Invalid template validation passed');
    } catch (err) {
        console.error('❌ Invalid template validation failed:', err);
        process.exit(1);
    }

    // 5. Export Resume (PDF)
    try {
        const exportRes = await fetch(`${BASE_URL}/api/resumes/${resumeId}/export`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${googleToken}`
            },
            body: JSON.stringify({ format: 'pdf' })
        });
        assert.strictEqual(exportRes.status, 200, 'Export PDF failed');
        const contentType = exportRes.headers.get('content-type');
        assert.ok(contentType?.includes('application/pdf'), 'Invalid content type for PDF');
        console.log('✅ Export PDF passed');
    } catch (err) {
        console.error('❌ Export PDF failed:', err);
        process.exit(1);
    }

    console.log('🎉 All tests passed!');
}

runTests();
