import React, { useState } from 'react';
import "./SwitchBlock.scss";

// Группа кнопок-переключателей: активная кнопка хранится в state,
// а не через ручные addEventListener/classList по DOM.
const SwitchBlock = ({ children, switchHandler, firstActive = false }) => {
    const [activeIndex, setActiveIndex] = useState(firstActive ? 0 : -1);

    return (
        <div className='switch_block'>
            {
                React.Children.map(children, (child, index) => {
                    if (!React.isValidElement(child)) return child;

                    return React.cloneElement(child, {
                        active: index === activeIndex || !!child.props.active,
                        onClick: (e) => {
                            if (child.props.onClick) child.props.onClick(e);
                            setActiveIndex(index);
                            if (switchHandler) switchHandler(child.props['data-param']);
                        }
                    });
                })
            }
        </div>
    )
}

export default SwitchBlock;
