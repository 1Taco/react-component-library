import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { expect, fn } from 'storybook/test';

const meta = {
    title: 'Components/Button',
    component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: "Save Changes",
        onClick: fn(),
    },
    play: async ({ args, canvas, userEvent }) => {
        const button = canvas.getByRole('button', { 
            name: 'Save Changes',
        });

        await userEvent.click(button);

        await expect(args.onClick).toHaveBeenCalledTimes(1);
    },
};

export const Disabled: Story = {
    args: {
        label: "Save Changes",
        disabled: true,
        onClick: fn(),
    },
    play: async ({ args, canvas, userEvent }) => {
        const button = canvas.getByRole('button', {
            name: 'Save Changes',
        });

        await expect(button).toBeDisabled();
        await userEvent.click(button);
        
        await expect(args.onClick).not.toHaveBeenCalled();
    },
};

export const Loading: Story = {
    args: {
        label: "Save Changes",
        loading: true,
        onClick: fn(),
    },
    play: async ({ args, canvas, userEvent }) => {
        const button = canvas.getByRole('button', {
            name: 'Save Changes',
        });

        await expect(button).toBeDisabled();
        await expect(button).toHaveAttribute('aria-busy', 'true');
        await userEvent.click(button);
        
        await expect(args.onClick).not.toHaveBeenCalled();
    },
};

export const Keyboard: Story = {
    args: {
        label: "Save Changes",
        onClick: fn(),
    },

    play: async ({ args, canvas, userEvent }) => {
        const button = canvas.getByRole('button', {
            name: 'Save Changes',
        });

        await userEvent.tab();
        await expect(button).toHaveFocus();
        
        await userEvent.keyboard('{Enter}');
        await expect(args.onClick).toHaveBeenCalledTimes(1);

        await userEvent.keyboard(' ');
        await expect(args.onClick).toHaveBeenCalledTimes(2);
    },
};
const submitSpy = fn();
export const Submit: Story = {
    args: {
        label: "Submit",
        type: 'submit',
    },
    render: (args) => (
        <form 
            onSubmit={(e) => {
                e.preventDefault();
                submitSpy();
            }}
        >
            <Button {...args} />
        </form>
    ),
    play: async ({ canvas, userEvent }) => {
        submitSpy.mockClear();

        const  button = canvas.getByRole('button', {
            name: 'Submit',
        });

        await userEvent.click(button);
        await expect(submitSpy).toHaveBeenCalledTimes(1);
    }
};