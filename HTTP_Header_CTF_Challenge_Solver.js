const fetch = require('node-fetch');
const crypto = require('crypto');

// OPTIMIZED CTF SOLVER - Direct approach based on known requirements
console.log('🚀 OPTIMIZED CTF SOLVER - Direct Challenge Solutions');
console.log('📡 Using known requirements for each challenge - no discovery phase\n');

const BASE_URL = 'http://147.93.72.212:5001';
let globalAuth = { sessionId: null, token: null };

// Get authentication (login)
async function getAuth() {
    if (globalAuth.sessionId) return globalAuth;
    
    try {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'User-Agent': 'curl/7.68.0'
            },
            body: JSON.stringify({
                "username": "admin", 
                "password": "pass123"
            })
        });
        
        if (response.status === 429) {
            console.log('🔄 Rate limited on login, will continue anyway...');
            await new Promise(resolve => setTimeout(resolve, 2000));
            return await getAuth(); // Retry
        }
        
        const data = await response.json();
        
        // Extract sessionId from Set-Cookie header if available
        let sessionId = data.sessionId;
        if (!sessionId && response.headers.get('set-cookie')) {
            const setCookie = response.headers.get('set-cookie');
            const match = setCookie.match(/sessionid=([^;]+)/);
            if (match) {
                sessionId = match[1];
            }
        }
        
        globalAuth = {
            sessionId: sessionId,
            token: data.token
        };
        console.log('🔑 Authentication obtained');
        return globalAuth;
    } catch (error) {
        console.error('❌ Login failed:', error.message);
        return { sessionId: null, token: null };
    }
}

// Challenge 8: Get crypto challenge
async function getCryptoChallenge() {
    try {
        const response = await fetch(`${BASE_URL}/classwork8/login`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'User-Agent': 'curl/7.68.0'
            },
            body: JSON.stringify({
                "username": "student", 
                "password": "pass123"
            })
        });
        return await response.json();
    } catch (error) {
        console.error('❌ Crypto challenge failed:', error.message);
        return null;
    }
}

// Direct challenge solvers - no discovery phase needed
const directSolvers = {
    1: async () => {
        console.log('🎯 Challenge 1: Direct GET with X-API-Version');
        const response = await fetch(`${BASE_URL}/classwork1`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'X-API-Version': 'v1'
            }
        });
        return await response.json();
    },

    2: async () => {
        console.log('🎯 Challenge 2: Direct POST with API key');
        const response = await fetch(`${BASE_URL}/classwork2`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-API-Key': 'ctf-api-key-2024'
            },
            body: JSON.stringify({ "action": "authenticate" })
        });
        return await response.json();
    },

    3: async () => {
        console.log('🎯 Challenge 3: Direct POST with token and code');
        const response = await fetch(`${BASE_URL}/classwork3?name=daniel`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Challenge-Token': 'ctf-challenge-2024'
            },
            body: JSON.stringify({ "code": "ladiesfirst" })
        });
        return await response.json();
    },

    4: async () => {
        console.log('🎯 Challenge 4: Direct OPTIONS with CORS headers');
        const response = await fetch(`${BASE_URL}/classwork4`, {
            method: 'OPTIONS',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Options-Token': 'cors-preflight-2024',
                'Origin': 'http://localhost:3000',
                'Access-Control-Request-Method': 'POST'
            }
        });
        return await response.json();
    },

    5: async () => {
        console.log('🎯 Challenge 5: Direct PUT with auth (Flag 1/3)');
        const auth = await getAuth();
        const response = await fetch(`${BASE_URL}/classwork5`, {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'secretvalue',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${auth.token}`
            }
        });
        return await response.json();
    },

    '5b': async () => {
        console.log('🎯 Challenge 5: Direct PATCH with auth (Flag 2/3)');
        const auth = await getAuth();
        const response = await fetch(`${BASE_URL}/classwork5`, {
            method: 'PATCH',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'secretvalue',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${auth.token}`
            }
        });
        return await response.json();
    },

    '5c': async () => {
        console.log('🎯 Challenge 5: Direct DELETE with auth (Flag 3/3)');
        const auth = await getAuth();
        const response = await fetch(`${BASE_URL}/classwork5`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'secretvalue',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${auth.token}`
            }
        });
        return await response.json();
    },

    6: async () => {
        console.log('🎯 Challenge 6: Direct DELETE with auth');
        const auth = await getAuth();
        const response = await fetch(`${BASE_URL}/classwork6`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'secretvalue',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${auth.token}`
            }
        });
        return await response.json();
    },

    7: async () => {
        console.log('🎯 Challenge 7: Direct OPTIONS with complex headers');
        const auth = await getAuth();
        const response = await fetch(`${BASE_URL}/classwork7?access=granted`, {
            method: 'OPTIONS',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'QPD3f%opvalue',
                'Referer': 'https://trusted-client.local',
                'X-Code-Name': 'agent-007',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${auth.token}`
            },
            body: JSON.stringify({ "name": "cyber", "level": 5 })
        });
        return await response.json();
    },

    8: async () => {
        console.log('🎯 Challenge 8: Direct DELETE with crypto challenge');
        const auth = await getAuth();
        const cryptoData = await getCryptoChallenge();
        
        if (!cryptoData || !cryptoData.challenge) {
            throw new Error('Failed to get crypto challenge');
        }
        
        // Calculate MD5 of challenge
        const md5Hash = crypto.createHash('md5').update(cryptoData.challenge).digest('hex');
        
        // Create request body
        const body = {
            "challenge": cryptoData.challenge,
            "response": md5Hash
        };
        
        // Create HMAC signature
        const secretKey = 'ctf-secret-key-2025-do-not-share-in-production';
        const bodyStr = JSON.stringify(body);
        const signature = crypto.createHmac('sha256', secretKey).update(bodyStr).digest('hex');
        
        console.log(`🔢 Challenge: ${cryptoData.challenge}, MD5: ${md5Hash}`);
        
        const response = await fetch(`${BASE_URL}/classwork8`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-Custom-Header': 'secretvalue',
                'Cookie': `sessionid=${auth.sessionId}`,
                'Authorization': `Bearer ${cryptoData.token}`,
                'X-Payload-Signature': signature
            },
            body: bodyStr
        });
        return await response.json();
    },

    9: async () => {
        console.log('🎯 Challenge 9: Direct GET (rate limit bypass)');
        const response = await fetch(`${BASE_URL}/classwork9`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0'
            }
        });
        return await response.json();
    },

    10: async () => {
        console.log('🎯 Challenge 10: Direct POST with ordered headers');
        // Header order is critical for this challenge
        const response = await fetch(`${BASE_URL}/classwork10`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'curl/7.68.0',
                'Content-Type': 'application/json',
                'X-First': 'alpha',
                'X-Second': 'beta',
                'X-Third': 'gamma'
            },
            body: JSON.stringify({})
        });
        return await response.json();
    }
};

// Main execution
async function runOptimizedSolver() {
    const results = [];
    let flagCount = 0;
    
    console.log('🎯 Running optimized direct challenge solver...\n');
    
    // Standard challenges 1-4
    for (let i = 1; i <= 4; i++) {
        console.log(`\n============================================================`);
        console.log(`🎯 CHALLENGE ${i} - DIRECT SOLUTION`);
        console.log(`============================================================\n`);
        
        try {
            const result = await directSolvers[i]();
            
            if (result.flag) {
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`🏆 FLAG CAPTURED: ${result.flag}`);
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`✅ Challenge ${i}: SUCCESS\n`);
                flagCount++;
                results.push({ challenge: i, status: 'SUCCESS', flag: result.flag });
            } else {
                console.log(`❌ Challenge ${i}: FAILED - ${result.error || result.message}`);
                if (result.error && result.error.includes('Too many requests')) {
                    console.log('🔄 Rate limited, continuing anyway...');
                    await new Promise(resolve => setTimeout(resolve, 3000));
                }
                results.push({ challenge: i, status: 'FAILED', error: result.error || result.message });
            }
            
        } catch (error) {
            console.log(`❌ Challenge ${i}: ERROR - ${error.message}`);
            results.push({ challenge: i, status: 'ERROR', error: error.message });
        }
        
        // Brief pause between challenges
        console.log('⏳ Waiting 2s before next challenge...');
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    // Challenge 5 with 3 methods (PUT, PATCH, DELETE)
    const challenge5Methods = ['5', '5b', '5c'];
    const methodNames = ['PUT', 'PATCH', 'DELETE'];
    
    for (let j = 0; j < challenge5Methods.length; j++) {
        const challengeKey = challenge5Methods[j];
        const methodName = methodNames[j];
        
        console.log(`\n============================================================`);
        console.log(`🎯 CHALLENGE 5${j > 0 ? String.fromCharCode(97 + j) : ''} - ${methodName} METHOD`);
        console.log(`============================================================\n`);
        
        try {
            const result = await directSolvers[challengeKey]();
            
            if (result.flag) {
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`🏆 FLAG CAPTURED: ${result.flag}`);
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`✅ Challenge 5 (${methodName}): SUCCESS\n`);
                flagCount++;
                results.push({ challenge: `5${j > 0 ? String.fromCharCode(97 + j) : ''}`, status: 'SUCCESS', flag: result.flag, method: methodName });
            } else {
                console.log(`❌ Challenge 5 (${methodName}): FAILED - ${result.error || result.message}`);
                results.push({ challenge: `5${j > 0 ? String.fromCharCode(97 + j) : ''}`, status: 'FAILED', error: result.error || result.message, method: methodName });
            }
            
        } catch (error) {
            console.log(`❌ Challenge 5 (${methodName}): ERROR - ${error.message}`);
            results.push({ challenge: `5${j > 0 ? String.fromCharCode(97 + j) : ''}`, status: 'ERROR', error: error.message, method: methodName });
        }
        
        // Brief pause between methods
        if (j < challenge5Methods.length - 1) {
            console.log('⏳ Waiting 2s before next method...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
    
    // Continue with challenges 6-10
    for (let i = 6; i <= 10; i++) {
        console.log(`\n============================================================`);
        console.log(`🎯 CHALLENGE ${i} - DIRECT SOLUTION`);
        console.log(`============================================================\n`);
        
        try {
            const result = await directSolvers[i]();
            
            if (result.flag) {
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`🏆 FLAG CAPTURED: ${result.flag}`);
                console.log(`🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉`);
                console.log(`✅ Challenge ${i}: SUCCESS\n`);
                flagCount++;
                results.push({ challenge: i, status: 'SUCCESS', flag: result.flag });
            } else {
                console.log(`❌ Challenge ${i}: FAILED - ${result.error || result.message}`);
                if (result.error && result.error.includes('Too many requests')) {
                    console.log('🔄 Rate limited, continuing anyway...');
                    await new Promise(resolve => setTimeout(resolve, 3000));
                }
                results.push({ challenge: i, status: 'FAILED', error: result.error || result.message });
            }
            
        } catch (error) {
            console.log(`❌ Challenge ${i}: ERROR - ${error.message}`);
            results.push({ challenge: i, status: 'ERROR', error: error.message });
        }
        
        // Brief pause between challenges
        if (i < 10) {
            console.log('⏳ Waiting 2s before next challenge...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
    
    // Final results
    console.log('\n======================================================================');
    console.log('📊 OPTIMIZED SOLVER FINAL RESULTS');
    console.log('======================================================================\n');
    
    console.log(`✅ Flags captured: ${flagCount}/12\n`);
    
    console.log('🏆 CAPTURED FLAGS:\n');
    results.forEach(result => {
        if (result.flag) {
            const challengeDisplay = result.method ? `${result.challenge} (${result.method})` : result.challenge;
            console.log(`   Challenge ${challengeDisplay}: ${result.flag}`);
        }
    });
    
    console.log(`\n🎉 Success Rate: ${(flagCount/12*100).toFixed(1)}%`);
    
    if (flagCount === 12) {
        console.log('\n🏆🏆🏆 PERFECT SCORE! ALL CHALLENGES COMPLETED! 🏆🏆🏆');
    } else {
        console.log(`\n📈 ${flagCount} out of 12 challenges completed successfully`);
    }
    
    console.log('\n======================================================================');
}

// Start the optimized solver
runOptimizedSolver().catch(console.error);
