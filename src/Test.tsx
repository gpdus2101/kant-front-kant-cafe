import { useToggle } from './hooks/useToggle';

export default function Test() {
    // 커스텀 Hook
    const { on, toggle } = useToggle();

    return (
        <div className='flex items-center justify-center w-dvw h-dvh'>
            <button className='text-8xl' onClick={toggle}>
                {on ? '❤️' : '💔'}
            </button>
        </div>
    );
}
