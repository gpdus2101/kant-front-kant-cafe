import { createContext, useContext } from 'react';

type Customer = { name: string; grade: '일반' | 'VIP' };

// 1. Context 생성
const CustomerContext = createContext<Customer>({
    name: '손님',
    grade: '일반',
});

// 2. 컨텍스트에서 값 꺼내오기
function CustomerProps() {
    const customer = useContext(CustomerContext);
    return (
        <p>
            <span className='text-amber-300 font-bold'>{customer.name}</span>님
            <span className='ml-1'>({customer.grade})</span>
        </p>
    );
}

export function CustomerInfo() {
    // 로그인 유저 정보
    const loginUser: Customer = { name: '김칸트', grade: 'VIP' }; // 서버 데이터 임시
    return (
        <CustomerContext value={loginUser}>
            <CustomerProps />
        </CustomerContext>
    );
}
